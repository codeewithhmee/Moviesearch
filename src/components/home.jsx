import React, { use } from "react";
import MovieCard from "./moviecard";
import { useState, useEffect } from "react";
import FailedToFetch from "./failedToFetch";

const Home = () => {
  const [movieList, setMovieList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [failedToFetch,failtoFetchFun]=useState(false)
  // https://api.themoviedb.org/3/search/movie?api_key=5878d2ca42df158458cdade091233255&query=batman

async function searchMovie(params) {
  if(query.trim() === ""){
    movies();
    return;
  }
  setLoading(true);
  let API_KEY = "5878d2ca42df158458cdade091233255";
  const response = await fetch(
    `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${query}`
  );
  const data = await response.json();
  console.log(data.results);
  const formattedMovies = data.results.map((movie) => ({
    name: movie.title,
    quote: movie.overview,
    poster: `https://image.tmdb.org/t/p/w500${movie.poster_path}`,
    adult: movie.adult,
    release_date: movie.release_date,
    rating: movie.vote_average,
  }));
    setMovieList(formattedMovies);
    setLoading(false);
}
useEffect(() => {
   searchMovie();
  }, [query]);


  async function movies(params) {
    setLoading(true);
    let page = Math.floor(Math.random() * 500) + 1;
    let API_KEY = "5878d2ca42df158458cdade091233255";
    try {
      const response = await fetch(
      `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}&language=en-US&page=${page}`,
    );
    const data = await response.json();
    console.log(data);
    const formattedMovies = data.results.map((movie) => ({
      name: movie.title,
      quote: movie.overview,
      poster: `https://image.tmdb.org/t/p/w500${movie.poster_path}`,
      adult: movie.adult,
      release_date: movie.release_date,
      rating: movie.vote_average,
    }));

    setMovieList(formattedMovies);
    } catch (error) {
      console.log("error123"+error)
      failtoFetchFun(true);
    }
    setLoading(false);
  }
  
  useEffect(() => {
    movies();
  }, []);

  return (
  <section className="home main_section">
    <input
      className="search_movie"
      type="text"
      placeholder="Search movies..."
      value={query}
      onChange={(e) => setQuery(e.target.value)}
    />
    <div className="movies">
      <button
        onClick={movies}
        style={{ position: "fixed", bottom: "0px", margin: "5px" }}
      >
        Refresh
      </button>
      {failedToFetch ? (
        <FailedToFetch/>

      ) : loading ? (
        <h2 style={{ color: "white" }}>Loading...</h2>
      ) : movieList.length === 0 ? (
        <h2 style={{ color: "white" }}>No movies found.</h2>
      ) : (
        movieList.map((movie, index) => (
          <MovieCard key={index} details={movie} />
        ))
      )}

    </div>
  </section>
);
};

export default Home;
