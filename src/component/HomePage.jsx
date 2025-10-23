import React from "react";
import '..//css/HomePage.css'
import { Link } from "react-router-dom"
function HomePage() {

    return(
       <div className='overlay'>
           <div className='app-background'>
           <div class='spec' >
            <div>
                <p style={{fontSize:'15px'}}>5 Beds  2 Baths  180 sqft </p>
                <h1 id='mainText'>Office Space at<br/>Northwest</h1>
                <h3>$250/month</h3>
             <Link to="/details">   
            <button className="details-button" > 
                  View Details <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" class="bi bi-arrow-right" viewBox="0 0 16 16">
  <path fill-rule="evenodd" d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8"/>
</svg></button>
</Link>
           </div>
          </div>
         {/* <div className="search-container">
        <input 
          type="text" 
          className="search-bar" 
          placeholder="Search for homes, listings, or members..." 
        />
        <button className="search-button">Search</button>
      </div> */}
        </div>
       </div>
    )
}

export default HomePage;