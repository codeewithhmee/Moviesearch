import React from 'react'
import { Link,NavLink } from 'react-router-dom'
const Navbar = () => {
  return (
    <nav>
      <ul>
        <li>
          <NavLink className={({isActive})=>{
            return isActive ? "active" : "nonActive";
          }} to="/">Home</NavLink>
        </li>
       
        <li>
          <NavLink className={({isActive})=>{
            return isActive ? "active" : "nonActive";
          }} to="/detail/">Detail</NavLink>
        </li>
        <li>
          <NavLink className={({isActive})=>{
            return isActive ? "active" : "nonActive";
          } } to="/watchlist">Watchlist</NavLink>
        </li>
         {/* <li>
          <input type="text" placeholder='Search Movie' />
        </li> */}
      </ul>
    </nav>
  )
}

export default Navbar