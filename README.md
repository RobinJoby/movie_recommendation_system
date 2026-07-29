# 🎬 CineMatch — Movie Recommender

A full-stack movie recommendation app with a **Flask API** backend and a **React + Vite** frontend. Uses a pre-trained content-based similarity model to recommend movies.

## Project Structure

```
movie-recommender/
├── backend/
│   ├── app.py               # Flask API server
│   ├── .env                 # TMDB API key (not tracked by git)
│   └── requirements.txt     # Python dependencies
├── frontend/
│   ├── src/                 # React components
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── models/
│   ├── movie_dict.pkl       # Serialised movie metadata (not tracked by git)
│   └── similarity.pkl       # Pre-computed similarity matrix (not tracked by git)
└── README.md
```

## Model Files

The pre-trained `.pkl` files are **not included in this repository** because they exceed GitHub's file size limit (~175 MB total).

**To get them, choose one option:**

1. **Download from Google Drive:**
   - [`movie_dict.pkl`](https://drive.google.com/YOUR_LINK_HERE) (~2.3 MB)
   - [`similarity.pkl`](https://drive.google.com/YOUR_LINK_HERE) (~176 MB)
   - Place both files in the `models/` directory.

2. **Generate them yourself:**
   - Use the [TMDB 5000 Movies Dataset](https://www.kaggle.com/datasets/tmdb/tmdb-movie-metadata) from Kaggle.
   - Run a content-based filtering pipeline (bag-of-words + cosine similarity) to produce `movie_dict.pkl` and `similarity.pkl`.

> **Note:** Replace the Google Drive links above with your own after uploading the files.

## Prerequisites

- **Python 3.10+**
- **Node.js 18+**

## Setup & Run

### 1. Create a virtual environment (recommended)

```bash
cd backend
python -m venv venv

# Windows
venv\Scripts\activate

# macOS / Linux
source venv/bin/activate
```

### 2. Install dependencies

```bash
pip install -r requirements.txt
```

### 3. (Optional) Set a real TMDB API key

```bash
# Windows PowerShell
$env:TMDB_API_KEY="your_real_api_key_here"

# macOS / Linux
export TMDB_API_KEY="your_real_api_key_here"
```

A dummy key is used by default so the server will start without one.

### 4. Start the server

```bash
python app.py
```

The API will be available at **http://127.0.0.1:5000**.

## API Endpoints

### `GET /`

Health-check endpoint.

**Response:**
```json
{
  "status": "ok",
  "message": "Movie Recommendation API is running.",
  "endpoints": {
    "/api/recommend?title=<movie>": "GET — returns top 5 similar movies"
  }
}
```

### `GET /api/recommend?title=<movie>`

Returns the top 5 most similar movies for the given title.

**Parameters:**

| Param   | Type   | Required | Description                     |
|---------|--------|----------|---------------------------------|
| `title` | string | ✅       | Movie title to get recs for     |

**Example request:**
```
GET http://127.0.0.1:5000/api/recommend?title=Avatar
```

**Success response (200):**
```json
{
  "title": "Avatar",
  "recommendations": [
    "Guardians of the Galaxy",
    "Star Trek Beyond",
    "Aliens",
    "Star Wars",
    "Independence Day"
  ]
}
```

**Error responses:**

| Code | Reason                                |
|------|---------------------------------------|
| 400  | Missing `title` query parameter       |
| 404  | Movie not found in the database       |
| 500  | Internal error during recommendation  |
