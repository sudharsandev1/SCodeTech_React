import React from 'react'
import{Link} from 'react-router-dom'
function Navbar() {
  return (
    <>
    <nav>
        
          <h2>
              S CodeTech
          </h2>
           <Link to="/">
        <button className="navbar-home">
          Home
        </button>
        </Link>
        
        <Link to="/login">
        <button className="navbar-btn">
          Login
        </button>
        </Link>
    </nav>
    </>
  )
}

export default Navbar