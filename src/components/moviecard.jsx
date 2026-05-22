import React from "react";
import { useNavigate } from 'react-router-dom';

const MovieCard = (props) => {
  const navigate = useNavigate();

  const check_box_handeler = (e) => {
  e.stopPropagation();

  // getexisting watchlist from localStorage
  const existing = JSON.parse(localStorage.getItem("watchlist")) || [];

  // check if movie already in watchlist
  const alreadySaved = existing.find(m => m.name === props.details.name);

  if (alreadySaved) {
    // remove from watchlist
    const updated = existing.filter(m => m.name !== props.details.name);
    localStorage.setItem("watchlist", JSON.stringify(updated));
    e.target.checked = false;
   
  } else {
    // add to watchlist
    const updated = [...existing, props.details];
    localStorage.setItem("watchlist", JSON.stringify(updated));
    e.target.checked = true;
  
  }
};

  const goto = (r) => {
    window.open(`https://www.youtube.com/results?search_query=${r} full movie in hindi dubbed `, "_blank");
  };

  return (
    <div
      onClick={() => navigate(`/detail/${props.details.name}`)}
      className="movie_card"
      style={{ backgroundImage: `url(${props.details.poster})` }}
    >
      <div className="movie_name">{props.details.name}</div>
      <div className="lower_details">
        <div className="mm">
          <button onClick={(e) => {
            e.stopPropagation(); 
            goto(props.details.name);
          }}>
            Watch Now
          </button>
          <span>Rating: {props.details.rating || "***"}</span>
        </div>
        <div className="mm">
          <span>{props.details.adult ? "Adult" : "No Adult"}</span>
          <span>Release Date: {props.details.release_date || "***"}</span>
          <span style={{ display: "flex", gap: "7px" }}>
            Save:
            <input
              type="checkbox"
              className="check"
             onClick={(e)=>{check_box_handeler(e)}}
            />
          </span>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;