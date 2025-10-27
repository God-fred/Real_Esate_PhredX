import React from 'react'
import "../Nav Sections/Bloga.css"


export default function Blogs() {
  return (
    <div >

  
    <div className='container-fluid blog-background'>

        <div className="etxt">
         <h1>Our Blogs</h1>
      <h6>Latest Properties</h6>  
    </div>  
        </div>

         <div class="search-section">
            <div class="search-wrapper">
                <input 
                    type="text" 
                    class="search-input" 
                    placeholder="Search articles..."
                    id="searchInput"
                />
                <button class="search-button" id="searchBtn">Search</button>
            </div>
        </div>
     
      </div>
  )
}
