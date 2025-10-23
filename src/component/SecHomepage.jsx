import '..//css/SecHomepage.css'

function SecHomePage() {
    return(
        <div className='app-background1'>
           <div class='spec' >
            <div>
              
                <h1 id='mainText'>Discover a place you'll<br/>Love to live</h1>
                <p style={{fontSize:'20px'}}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ab beatae, voluptatem vel</p>

                 {/* <button type="button" id='btn'class="btn btn-default dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false" style={{backgroundColor:'rgba(231, 200, 115, 1)', width:'150px',height:'50px', border:'none'}}>
                 View details <span class="caret-left"></span>
                </button> */}
                <button className="dets-button">View Properties</button>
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
    )
}

export default SecHomePage;