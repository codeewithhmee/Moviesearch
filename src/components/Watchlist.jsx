import React from 'react'

const Watchlist = () => {
  const movies = JSON.parse(localStorage.getItem("watchlist")) || [];

  const removeMovie = (movieName) => {
    const existing = JSON.parse(localStorage.getItem("watchlist")) || [];
    const updated = existing.filter(m => m.name !== movieName);
    localStorage.setItem("watchlist", JSON.stringify(updated));
    window.location.reload(); 
  };

  return (
    <div style={{
      color: "white",background: "#000000",minHeight: "100vh",padding: "2rem"}}>
      <div className="watchlist">
        {movies.length === 0 ? (
          <h2 style={{ color: "gray" }}>No movies saved yet!</h2>
        ) : (
          movies.map((movie, index) => (
            <div key={index} className="movie_card_watchlist">
              <img src={movie.poster} width="100px" />
              <p>{movie.name}</p>
              <p>⭐ {movie.rating}</p>
              <button className='rem' onClick={() => removeMovie(movie.name)}>
                Remove ❌
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Watchlist;