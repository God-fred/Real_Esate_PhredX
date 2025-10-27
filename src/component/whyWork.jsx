import { Link } from "react-router-dom";
import "../css/whyWork.css"
function WhyWork() {
    return(
        <div>
            <div className="container" >
                <div className="row" id="why">
                    <div className="col-md-9" id="text">
                        <h1>Sign in to streamline your search</h1>
                        <p>Save properties, create alerts and keep track of enquries you send to agents.</p>
                    </div>
                     <div className="col-md-3">
                        <div id="bttn">
                           <Link to="/login"> <button type="button" id='btn'class="btn btn-default bttn dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false" >
                 Sign In or Create Account  <span class="caret-left"></span>
                </button></Link>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    )
    
}
export default WhyWork;