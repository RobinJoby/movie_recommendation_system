"""
Flask API backend for a Movie Recommendation System.

Loads pre-trained similarity data from .pkl files and exposes
a /api/recommend endpoint that returns the top 5 most similar
movies for a given title.
"""

import os
import pickle

from dotenv import load_dotenv

import pandas as pd
from flask import Flask, jsonify, request
from flask_cors import CORS

# ---------------------------------------------------------------------------
# App configuration
# ---------------------------------------------------------------------------
app = Flask(__name__)
CORS(app)

# Load variables from .env file
load_dotenv()

# TMDB API key — set it in the .env file
TMDB_API_KEY = os.environ.get("TMDB_API_KEY", "DUMMY_TMDB_API_KEY_REPLACE_ME")

# ---------------------------------------------------------------------------
# Load pre-trained model artefacts once at startup
# ---------------------------------------------------------------------------
MODELS_DIR = os.path.join(
    os.path.dirname(os.path.abspath(__file__)), os.pardir, "models"
)

try:
    with open(os.path.join(MODELS_DIR, "movie_dict.pkl"), "rb") as f:
        movies_dict = pickle.load(f)
    movies_df = pd.DataFrame(movies_dict)

    with open(os.path.join(MODELS_DIR, "similarity.pkl"), "rb") as f:
        similarity = pickle.load(f)

    print(f"✔ Loaded {len(movies_df)} movies and similarity matrix "
          f"{similarity.shape}")
except FileNotFoundError as exc:
    raise SystemExit(
        f"Could not find model files in '{MODELS_DIR}'. "
        "Make sure movie_dict.pkl and similarity.pkl exist."
    ) from exc

# ---------------------------------------------------------------------------
# Helper
# ---------------------------------------------------------------------------

def _recommend(movie_title: str, top_n: int = 5) -> tuple[str | None, list[dict]]:
    """Return (matched_title, [{title, movie_id}, ...]) for *movie_title*."""
    query = movie_title.lower().strip()

    # 1) Exact (case-insensitive) match
    matches = movies_df[movies_df["title"].str.lower() == query]

    # 2) Fallback: partial / substring match (e.g. "spiderman" → "Spider-Man")
    if matches.empty:
        matches = movies_df[
            movies_df["title"].str.lower().str.replace(r"[^a-z0-9]", "", regex=True)
            .str.contains(query.replace(" ", ""), regex=False)
        ]

    if matches.empty:
        return None, []

    movie_index = matches.index[0]
    matched_title = movies_df.iloc[movie_index]["title"]
    distances = similarity[movie_index]

    # Sort by similarity (descending), skip the movie itself (index 0)
    similar_indices = sorted(
        list(enumerate(distances)),
        key=lambda x: x[1],
        reverse=True,
    )[1 : top_n + 1]

    recs = [
        {
            "title": movies_df.iloc[i[0]]["title"],
            "movie_id": int(movies_df.iloc[i[0]]["movie_id"]),
        }
        for i in similar_indices
    ]
    return matched_title, recs

# ---------------------------------------------------------------------------
# Routes
# ---------------------------------------------------------------------------

@app.route("/")
def index():
    """Health-check / welcome route."""
    return jsonify({
        "status": "ok",
        "message": "Movie Recommendation API is running.",
        "endpoints": {
            "/api/recommend?title=<movie>": "GET — returns top 5 similar movies",
        },
    })


@app.route("/api/recommend", methods=["GET"])
def recommend():
    """
    Return the top 5 recommended movies for the given title.

    Query params
    ------------
    title : str (required)
        The movie title to base recommendations on.
    """
    title = request.args.get("title")

    # --- Validation -----------------------------------------------------------
    if not title:
        return jsonify({
            "error": "Missing required query parameter 'title'.",
            "usage": "/api/recommend?title=Avatar",
        }), 400

    # --- Recommendation -------------------------------------------------------
    try:
        matched_title, recommendations = _recommend(title)
    except Exception as exc:
        return jsonify({
            "error": "An internal error occurred while generating recommendations.",
            "details": str(exc),
        }), 500

    if not recommendations:
        return jsonify({
            "error": f"Movie '{title}' not found in the database.",
            "hint": "Check the spelling or try another title.",
        }), 404

    return jsonify({
        "title": matched_title,
        "recommendations": recommendations,
    })

# ---------------------------------------------------------------------------
# Entry-point
# ---------------------------------------------------------------------------
if __name__ == "__main__":
    app.run(debug=True, port=5000)
