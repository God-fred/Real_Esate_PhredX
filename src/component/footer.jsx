import "..//css/footer.css"
import twitter from "..//images/twitter.png"
import link from "..//images/linkedin.png"
import inst from "../images/instagram.png"
import fb from "../images/facebook-app-symbol.png"
import image from '../images/Group 10.png'
function Footer() {
    return(
        <div>
            <div className="container">
            <div className="row">
                <h1>Stay Up to Date</h1>
                <p>Subscribe to our newsletter to recieve our weekly feed.</p>
                {/* <form action="">
                      <div class="form-group">
    <div className="search-box">
          <input 
            type="text" 
            className="search-bar" 
            placeholder="Your e-mail" 
          />
          <button className="search-button">Send</button>
        </div>
  </div>
                </form> */}
                <form class="form-inline">
  <div class="form-group">
    <label class="sr-only">Your email</label>
  </div>
  <div class="form-group">
    <label for="inputPassword2" class="sr-only">Password</label>
    <input type="password" class="form-control" id="inputPassword2" placeholder="Your Email"/>
  </div>
  <button type="submit" class="btn btn-default">Send</button>
</form>

            </div>
            </div>
            <div className="container-fluid">
                    <div className="col-md-4" style={{marginTop:"60px"}}>
                       Copyright 2025JustHome
                    </div>
                    <div className="col-md-4">
                        <h1 style={{padding:"20px"}}>JustHome</h1>
                    </div>
                    <div className="col-md-4">
                       <div className="img-details">
                        <img src={fb} alt="1" style={{width:"20px", height:"20px", marginRight:"20px"}}/>
                       <img src={twitter} alt="2" style={{width:"20px", height:"20px" ,marginRight:"20px"}}/> 
                       <img src={inst} alt="3" style={{width:"20px", height:"20px", marginRight:"20px"}}/>
                       <img src={link} alt="4" style={{width:"20px", height:"20px", marginRight:"20px"}}/>
                       </div>
                    </div>
             
            </div>
        </div>
    )
    
}
export default Footer;