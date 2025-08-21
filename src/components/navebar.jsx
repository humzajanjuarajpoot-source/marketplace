import React from 'react'
import '../css/navbar.css'

export const Navebar=()=> {
  return (
    <>
   <nav className="navbar">
        <img className='nav-img'
           src="/path/to/your-image.png"
           alt="Search" />
      <form className="d-flex" role="search">
         <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search"/>
         <button className="btn btn-outline-success custom-img" type="submit">Search</button>
      </form>
     
    
    
    </nav>

    </>
  )
}

