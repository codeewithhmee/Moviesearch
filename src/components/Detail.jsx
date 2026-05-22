import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';

const API_KEY = "5878d2ca42df158458cdade091233255";

const Detail = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  if(id==undefined) return <h2 style={{ color: "red", textAlign: "center" ,backgroundColor:"black"}}>No movie specified!</h2>;

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        setLoading(true);
        // serch by name to get id
        const searchRes = await fetch(
          `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${id}`
        );
        const searchData = await searchRes.json();
        console.log(searchData.results);

        if (searchData.results.length === 0) {
          setError(true);
          return;
        }

        // get details using movie id
        const movieId = searchData.results[0].id;
        const detailRes = await fetch(
          `https://api.themoviedb.org/3/movie/${movieId}?api_key=${API_KEY}&append_to_response=videos,credits`
        );
        const detailData = await detailRes.json();
        setMovie(detailData);

      } catch (err) {
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchMovie();
  }, [id]);

  if (loading) return <h2 style={{ color: "white", textAlign: "center" }}>Loading...</h2>;
  if (error)   return <h2 style={{ color: "red",   textAlign: "center" }}>Movie not found!</h2>;

  // get trailer
  const trailer = movie.videos?.results?.find(v => v.type === "Trailer");

  // get top 5 cast
  const cast = movie.credits?.cast?.slice(0, 5);

  return (
    <div style={{
      color: "white",
      minHeight: "100vh",
      background: "#121212",
      padding: "2rem"
    }}>
     

      {/* top section */}
      <div style={{ display: "flex", gap: "2rem", flexWrap: "wrap" }}>

        {/* poster */}
        <img
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title}
          style={{ width: "250px", borderRadius: "12px" }}
        />

        {/* info */}
        <div style={{ flex: 1 }}>
          <h1>{movie.title}</h1>
          <p style={{ color: "#aaa", fontStyle: "italic" }}>{movie.tagline}</p>

          <p style={{ marginTop: "1rem" }}>{movie.overview}</p>

          <div style={{ marginTop: "1rem", display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            <span>⭐ {movie.vote_average?.toFixed(1)}</span>
            <span>📅 {movie.release_date}</span>
            <span>⏱ {movie.runtime} min</span>
            <span>🌐 {movie.original_language?.toUpperCase()}</span>
          </div>

          {/* genres */}
          <div style={{ marginTop: "1rem", display: "flex", gap: "8px", flexWrap: "wrap" }}>
            {movie.genres?.map(g => (
              <span key={g.id} style={{
                background: "#333",
                padding: "4px 12px",
                borderRadius: "20px",
                fontSize: "13px"
              }}>
                {g.name}
              </span>
            ))}
          </div>

          {/* trailer button */}
          {trailer && (
            <a
              href={`https://www.youtube.com/watch?v=${trailer.key}`}
              target="_blank"
              rel="noreferrer"
              style={{
                display: "inline-block",
                marginTop: "1.5rem",
                background: "red",
                color: "white",
                padding: "10px 20px",
                borderRadius: "8px",
                textDecoration: "none",
                fontWeight: "bold"
              }}
            >
              ▶ Watch Trailer
            </a>
          )}
        </div>
      </div>

      {/* cast section */}
      {cast?.length > 0 && (
        <div style={{ marginTop: "2rem" }}>
          <h2>Top Cast</h2>
          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginTop: "1rem" }}>
            {cast.map(person => (
              <div key={person.id} style={{ textAlign: "center", width: "100px" }}>
                <img
                  src={
                    person.profile_path
                      ? `https://image.tmdb.org/t/p/w185${person.profile_path}`
                      : "https://placehold.co/100x150?text=No+Image"
                  }
                  alt={person.name}
                  style={{ width: "80px", height: "80px", borderRadius: "50%", objectFit: "cover" }}
                />
                <p style={{ fontSize: "12px", marginTop: "4px" }}>{person.name}</p>
                <p style={{ fontSize: "11px", color: "#aaa" }}>{person.character}</p>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};

export default Detail;