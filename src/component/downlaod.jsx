import apple from "../images/apple-173-svgrepo-com.svg"
import google from "..//images/google-play.png"
import "../css/download.css"
function Download() {
    return(
        <div>
            <div className="container" style={{ backgroundColor:" rgba(14, 235, 43, 1)", borderRadius:"20px"}}>
                <div className="row"id="download">
                    <div className="col-md-6" id="download">
                        <div className="txt-info">
                            <p>Start Today</p>
                            <h1>Download the App</h1>
                            <p>Take Classes on the go wuth just the Home App. Stream or download to
                            watch on the plane, the Subway or wherever you learn Best.</p>
                        </div>
                        
                            <div className="row">
                                <div className="col-md-6">
                                    <div className="ico" style={{display:"flex",  gap:10}}>                                   
                                      {/* <button type="button" class="bbttnn btn-success">
                                        <img src={apple} alt="" className="appp" />
                                        <div className="btxt">
                                                <p className="bt">Download on the </p>
                                            <h3 className="bbt">Apple Store</h3>
                                        </div> 
                                       </button> */}
                                       <div className="appstore-button">
  <img
src={apple}
    alt="App Store"
    className="appstore-logo"
  />
  <span>Download on the<br />Apple Store</span>
</div>
                                    </div>
                                 

                                </div>
                                 <div className="col-md-6">
                                        <div className="ico" style={{display:"flex",  gap:10}}>                                   
                                      {/* <button type="button" class="bbttnn btn-success">
                                        <img src={google} alt="" className="appp" />
                                        <div className="btxt">
                                                <p className="bt">Download on the </p>
                                            <h3 className="bbt">Play Store</h3>
                                        </div> 
                                       </button> */}
                                                  <div className="appstore-button">
  <img
    src={google}
    alt="App Store"
    className="appstore-logo"
  />
  <span>Download on the<br />Play Store</span>
</div>
                                    </div>
                               
                            </div>
                        </div>
                    </div>
                     <div className="col-md-6 img">
                        <img src="https://images.unsplash.com/photo-1448630360428-65456885c650?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=867" class="img-rounded img-responsive"/>
                    </div>
                </div>
            </div>
        </div>
    )
    
}

export default Download;