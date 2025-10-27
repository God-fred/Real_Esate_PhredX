import React from 'react'
import FeaturedProps from '../component/featuredProps'
import { Link } from 'react-router-dom'

export default function Listings() {
  return (
    <div>
      <h1>Listings</h1>
      <div className="search">
     
      </div>

        <div className="container" >
                <div className="row">
                   <Link to="/list"> <div class="col-md-4">
                        <div className="image" ><div className="captioon"></div>
                            <div class="land" style={{position:'absolute', zIndex:'10'}}>
                            <button type="button" class="btn btn-default">For Sale</button>
                            <button type="button" class="btn btn-primary">Featured</button>
                            <div className="details">
                                <h4 id="h4">Luxury Family Home</h4>
                                <div class='d' style={{display:'flex',gap:'10px'}}>
                                    <span class="glyphicon glyphicon-bed"></span>
                                    <p>1800-1818 79th St</p>
                                  
                                </div>
                                <div class='g' style={{display:'flex',gap:'10px'}}>
                                <div class='3-details'>
                                    <div style={{display:'flex',gap:'10px'}}>
                                    <span class="glyphicon glyphicon-bed"></span>
                                    <p>4</p>
                                  <p>|</p>
                                </div>
                                
                                </div>
                                    <div class='3-details'>
                                    <div style={{display:'flex',gap:'10px'}}>
                                    <span class="glyphicon glyphicon-grain"></span>
                                    <p>4</p>
                                  <p>|</p>
                                </div>
                                
                                </div>
                                <div class='3-details'>
                                    <div style={{display:'flex',gap:'10px'}}>
                                    <span class="glyphicon glyphicon-bed"></span>
                                    <p>4</p> 
                                      
                                </div><h5 className="amoun">$395,000</h5><div >
                                  
                                </div>
                                
                                </div>
</div>
                            </div>
                             </div>
                            <div className="an">
                                <img src="https://images.unsplash.com/photo-1605146769289-440113cc3d00?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cHJvcGVydGllc3xlbnwwfHwwfHx8MA%3D%3D" class="img-rounded img-responsive" />
                            </div>
                        </div>
                    </div></Link>
                   <Link to="/list"> <div class="col-md-4">
                        <div className="image" ><div className="captioon"></div>
                            <div class="land" style={{position:'absolute', zIndex:'10'}}>
                           
                           
                            <button type="button" class="btn btn-primary" style={{marginLeft:'-40px'}}>Featured</button>
                            <div className="details">
                                <h4 id="h4">Luxury Family Home</h4>
                                <div class='d' style={{display:'flex',gap:'10px'}}>
                                    <span class="glyphicon glyphicon-bed"></span>
                                    <p>1800-1818 79th St</p>
                                  
                                </div>
                                <div class='g' style={{display:'flex',gap:'10px'}}>
                                <div class='3-details'>
                                    <div style={{display:'flex',gap:'10px'}}>
                                    <span class="glyphicon glyphicon-bed"></span>
                                    <p>4</p>
                                  <p>|</p>
                                </div>
                                
                                </div>
                                    <div class='3-details'>
                                    <div style={{display:'flex',gap:'10px'}}>
                                    <span class="glyphicon glyphicon-grain"></span>
                                    <p>4</p>
                                  <p>|</p>
                                </div>
                                
                                </div>
                                <div class='3-details'>
                                    <div style={{display:'flex',gap:'10px'}}>
                                    <span class="glyphicon glyphicon-bed"></span>
                                    <p>4</p>
                                  
                                </div><h5 className="amoun">$395,000</h5>
                                {/* <div className="amount">
                                   <h4 >$395,000</h4>
                                </div> */}
                                </div>
</div>
                            </div>
                             </div>
                            <img src="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8cHJvcGVydGllc3xlbnwwfHwwfHx8MA%3D%3D" class="img-rounded img-responsive"/>
                        </div>
                    </div></Link>
                   <Link to="/list"> <div class="col-md-4">
                        <div className="image" ><div className="captioon"></div>
                            <div class="land" style={{position:'absolute', zIndex:'10'}}>
                            <button type="button" class="btn btn-primary" style={{marginLeft:'-40px'}}>Featured</button>
                            <div className="details">
                                <h4 id="h4">Luxury Family Home</h4>
                                <div class='d' style={{display:'flex',gap:'10px'}}>
                                    <span class="glyphicon glyphicon-bed"></span>
                                    <p>1800-1818 79th St</p>
                                  
                                </div>
                                <div class='g' style={{display:'flex',gap:'10px'}}>
                                <div class='3-details'>
                                    <div style={{display:'flex',gap:'10px'}}>
                                    <span class="glyphicon glyphicon-bed"></span>
                                    <p>4</p>
                                  <p>|</p>
                                </div>
                                
                                </div>
                                    <div class='3-details'>
                                    <div style={{display:'flex',gap:'10px'}}>
                                    <span class="glyphicon glyphicon-grain"></span>
                                    <p>4</p>
                                  <p>|</p>
                                </div>
                                
                                </div>
                                <div class='3-details'>
                                    <div style={{display:'flex',gap:'10px'}}>
                                    <span class="glyphicon glyphicon-bed"></span>
                                    <p>4</p>
                               
                                </div><h5 className="amoun">$395,000</h5>
                                 {/* <div className="amount">
                                   <h4 >$395,000</h4>
                                </div> */}
                                </div>
</div>
                            </div>
                             </div>
                            <img src="https://images.unsplash.com/photo-1558036117-15d82a90b9b1?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fHByb3BlcnRpZXN8ZW58MHx8MHx8fDA%3D" class="img-rounded img-responsive"/>
                        </div>
                    </div></Link>
                </div>
            </div>

            {/* End of container */}

             <div className="container" >
                <div className="row" >
                    
                    <Link to="/list"><div class="col-md-4">
                        <div className="image" ><div className="captioon"></div>
                            <div class="land" style={{position:'absolute', zIndex:'10'}}>
                           
                            <button type="button" class="btn btn-default">For Sale</button>
                            <button type="button" class="btn btn-primary">Featured</button>
                            <div className="details">
                                <h4 id="h4">Luxury Family Home</h4>
                                <div class='d' style={{display:'flex',gap:'10px'}}>
                                    <span class="glyphicon glyphicon-bed"></span>
                                    <p>1800-1818 79th St</p>
                                  
                                </div>
                                <div class='g' style={{display:'flex',gap:'10px'}}>
                                <div class='3-details'>
                                    <div style={{display:'flex',gap:'10px'}}>
                                    <span class="glyphicon glyphicon-bed"></span>
                                    <p>4</p>
                                  <p>|</p>
                                </div>
                                
                                </div>
                                    <div class='3-details'>
                                    <div style={{display:'flex',gap:'10px'}}>
                                    <span class="glyphicon glyphicon-grain"></span>
                                    <p>4</p>
                                  <p>|</p>
                                </div>
                                
                                </div>
                                <div class='3-details'>
                                    <div style={{display:'flex',gap:'10px'}}>
                                    <span class="glyphicon glyphicon-bed"></span>
                                    <p>4</p>
                                  
                                </div><h5 className="amoun">$395,000</h5>
                                 {/* <div className="amount">
                                   <h4 >$395,000</h4>
                                </div> */}
                                </div>
</div>
                            </div>
                             </div>
                            <img src="https://images.unsplash.com/photo-1634344656611-0773d8dbbe2c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8cHJvcGVydGllc3xlbnwwfHwwfHx8MA%3D%3D" class="img-rounded img-responsive"/>
                        </div>
                    </div></Link>
                    <div class="col-md-4">
                        <div className="image" ><div className="captioon"></div>
                            <div class="land" style={{position:'absolute', zIndex:'10'}}>
                           
                            <button type="button" class="btn btn-default">For Sale</button>
                            <button type="button" class="btn btn-primary">Featured</button>
                            <div className="details">
                                <h4 id="h4">Luxury Family Home</h4>
                                <div class='d' style={{display:'flex',gap:'10px'}}>
                                    <span class="glyphicon glyphicon-bed"></span>
                                    <p>1800-1818 79th St</p>
                                  
                                </div>
                                <div class='g' style={{display:'flex',gap:'10px'}}>
                                <div class='3-details'>
                                    <div style={{display:'flex',gap:'10px'}}>
                                    <span class="glyphicon glyphicon-bed"></span>
                                    <p>4</p>
                                  <p>|</p>
                                </div>
                                
                                </div>
                                    <div class='3-details'>
                                    <div style={{display:'flex',gap:'10px'}}>
                                    <span class="glyphicon glyphicon-grain"></span>
                                    <p>4</p>
                                  <p>|</p>
                                </div>
                                
                                </div>
                                <div class='3-details'>
                                    <div style={{display:'flex',gap:'10px'}}>
                                    <span class="glyphicon glyphicon-bed"></span>
                                    <p>4</p>
                                   
                                </div><h5 className="amoun">$395,000</h5>
                                 {/* <div className="amount" >
                                   <h4 >$395,000</h4>
                                </div> */}
                                </div>
</div>
                            </div>
                             </div>
                            <img src="https://images.unsplash.com/photo-1592595896551-12b371d546d5?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fHByb3BlcnRpZXN8ZW58MHx8MHx8fDA%3D" class="img-rounded img-responsive"/>
                        </div>
                    </div><div class="col-md-4">
                        <div className="image" ><div className="captioon"></div>
                            <div class="land" style={{position:'absolute', zIndex:'10'}}>
                           
                            <button type="button" class="btn btn-default">For Sale</button>
                            <button type="button" class="btn btn-primary">Featured</button>
                            <div className="details">
                                <h4 id="h4">Luxury Family Home</h4>
                                <div class='d' style={{display:'flex',gap:'10px'}}>
                                    <span class="glyphicon glyphicon-bed"></span>
                                    <p>1800-1818 79th St</p>
                                  
                                </div>
                                <div class='g' style={{display:'flex',gap:'10px'}}>
                                <div class='3-details'>
                                    <div style={{display:'flex',gap:'10px'}}>
                                    <span class="glyphicon glyphicon-bed"></span>
                                    <p>4</p>
                                  <p>|</p>
                                </div>
                                
                                </div>
                                    <div class='3-details'>
                                    <div style={{display:'flex',gap:'10px'}}>
                                    <span class="glyphicon glyphicon-grain"></span>
                                    <p>4</p>
                                  <p>|</p>
                                </div>
                                
                                </div>
                                <div class='3-details'>
                                    <div style={{display:'flex',gap:'10px'}}>
                                    <span class="glyphicon glyphicon-bed"></span>
                                    <p>4</p>
                                   
                                </div><h5 className="amoun">$395,000</h5>
                                  {/* <div className="amount">
                                   <h4 >$395,000</h4>
                                </div> */}
                                </div>
</div>
                            </div>
                             </div>
                            <img src="https://images.unsplash.com/photo-1560185127-6ed189bf02f4?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fHByb3BlcnRpZXN8ZW58MHx8MHx8fDA%3D" class="img-rounded img-responsive"/>
                        </div>
                    </div>
                    

                </div>

            </div> 
            {/* End of conatiner */}

            <div className="container" >
            
                <div className="row">
                    <div class="col-md-4">
                        <div className="image" ><div className="captioon"></div>
                            <div class="land" style={{position:'absolute', zIndex:'10'}}>
                            <button type="button" class="btn btn-default">For Sale</button>
                            <button type="button" class="btn btn-primary">Featured</button>
                            <div className="details">
                                <h4 id="h4">Luxury Family Home</h4>
                                <div class='d' style={{display:'flex',gap:'10px'}}>
                                    <span class="glyphicon glyphicon-bed"></span>
                                    <p>1800-1818 79th St</p>
                                  
                                </div>
                                <div class='g' style={{display:'flex',gap:'10px'}}>
                                <div class='3-details'>
                                    <div style={{display:'flex',gap:'10px'}}>
                                    <span class="glyphicon glyphicon-bed"></span>
                                    <p>4</p>
                                  <p>|</p>
                                </div>
                                
                                </div>
                                    <div class='3-details'>
                                    <div style={{display:'flex',gap:'10px'}}>
                                    <span class="glyphicon glyphicon-grain"></span>
                                    <p>4</p>
                                  <p>|</p>
                                </div>
                                
                                </div>
                                <div class='3-details'>
                                    <div style={{display:'flex',gap:'10px'}}>
                                    <span class="glyphicon glyphicon-bed"></span>
                                    <p>4</p> 
                                      
                                </div><h5 className="amoun">$395,000</h5><div >
                                  
                                </div>
                                
                                </div>
</div>
                            </div>
                             </div>
                            <div className="an">
                                <img src="https://images.unsplash.com/photo-1605146769289-440113cc3d00?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cHJvcGVydGllc3xlbnwwfHwwfHx8MA%3D%3D" class="img-rounded img-responsive" />
                            </div>
                        </div>
                    </div>
                    <div class="col-md-4">
                        <div className="image" ><div className="captioon"></div>
                            <div class="land" style={{position:'absolute', zIndex:'10'}}>
                           
                           
                            <button type="button" class="btn btn-primary" style={{marginLeft:'-40px'}}>Featured</button>
                            <div className="details">
                                <h4 id="h4">Luxury Family Home</h4>
                                <div class='d' style={{display:'flex',gap:'10px'}}>
                                    <span class="glyphicon glyphicon-bed"></span>
                                    <p>1800-1818 79th St</p>
                                  
                                </div>
                                <div class='g' style={{display:'flex',gap:'10px'}}>
                                <div class='3-details'>
                                    <div style={{display:'flex',gap:'10px'}}>
                                    <span class="glyphicon glyphicon-bed"></span>
                                    <p>4</p>
                                  <p>|</p>
                                </div>
                                
                                </div>
                                    <div class='3-details'>
                                    <div style={{display:'flex',gap:'10px'}}>
                                    <span class="glyphicon glyphicon-grain"></span>
                                    <p>4</p>
                                  <p>|</p>
                                </div>
                                
                                </div>
                                <div class='3-details'>
                                    <div style={{display:'flex',gap:'10px'}}>
                                    <span class="glyphicon glyphicon-bed"></span>
                                    <p>4</p>
                                  
                                </div><h5 className="amoun">$395,000</h5>
                                {/* <div className="amount">
                                   <h4 >$395,000</h4>
                                </div> */}
                                </div>
</div>
                            </div>
                             </div>
                            <img src="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8cHJvcGVydGllc3xlbnwwfHwwfHx8MA%3D%3D" class="img-rounded img-responsive"/>
                        </div>
                    </div><div class="col-md-4">
                        <div className="image" ><div className="captioon"></div>
                            <div class="land" style={{position:'absolute', zIndex:'10'}}>
                            <button type="button" class="btn btn-primary" style={{marginLeft:'-40px'}}>Featured</button>
                            <div className="details">
                                <h4 id="h4">Luxury Family Home</h4>
                                <div class='d' style={{display:'flex',gap:'10px'}}>
                                    <span class="glyphicon glyphicon-bed"></span>
                                    <p>1800-1818 79th St</p>
                                  
                                </div>
                                <div class='g' style={{display:'flex',gap:'10px'}}>
                                <div class='3-details'>
                                    <div style={{display:'flex',gap:'10px'}}>
                                    <span class="glyphicon glyphicon-bed"></span>
                                    <p>4</p>
                                  <p>|</p>
                                </div>
                                
                                </div>
                                    <div class='3-details'>
                                    <div style={{display:'flex',gap:'10px'}}>
                                    <span class="glyphicon glyphicon-grain"></span>
                                    <p>4</p>
                                  <p>|</p>
                                </div>
                                
                                </div>
                                <div class='3-details'>
                                    <div style={{display:'flex',gap:'10px'}}>
                                    <span class="glyphicon glyphicon-bed"></span>
                                    <p>4</p>
                               
                                </div><h5 className="amoun">$395,000</h5>
                                 {/* <div className="amount">
                                   <h4 >$395,000</h4>
                                </div> */}
                                </div>
</div>
                            </div>
                             </div>
                            <img src="https://images.unsplash.com/photo-1558036117-15d82a90b9b1?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fHByb3BlcnRpZXN8ZW58MHx8MHx8fDA%3D" class="img-rounded img-responsive"/>
                        </div>
                    </div>
                </div>
            </div>

            {/* End of container  */}

            
             <div className="container" >
                <div className="row" >
                    
                    <div class="col-md-4">
                        <div className="image" ><div className="captioon"></div>
                            <div class="land" style={{position:'absolute', zIndex:'10'}}>
                           
                            <button type="button" class="btn btn-default">For Sale</button>
                            <button type="button" class="btn btn-primary">Featured</button>
                            <div className="details">
                                <h4 id="h4">Luxury Family Home</h4>
                                <div class='d' style={{display:'flex',gap:'10px'}}>
                                    <span class="glyphicon glyphicon-bed"></span>
                                    <p>1800-1818 79th St</p>
                                  
                                </div>
                                <div class='g' style={{display:'flex',gap:'10px'}}>
                                <div class='3-details'>
                                    <div style={{display:'flex',gap:'10px'}}>
                                    <span class="glyphicon glyphicon-bed"></span>
                                    <p>4</p>
                                  <p>|</p>
                                </div>
                                
                                </div>
                                    <div class='3-details'>
                                    <div style={{display:'flex',gap:'10px'}}>
                                    <span class="glyphicon glyphicon-grain"></span>
                                    <p>4</p>
                                  <p>|</p>
                                </div>
                                
                                </div>
                                <div class='3-details'>
                                    <div style={{display:'flex',gap:'10px'}}>
                                    <span class="glyphicon glyphicon-bed"></span>
                                    <p>4</p>
                                  
                                </div><h5 className="amoun">$395,000</h5>
                                 {/* <div className="amount">
                                   <h4 >$395,000</h4>
                                </div> */}
                                </div>
</div>
                            </div>
                             </div>
                            <img src="https://images.unsplash.com/photo-1634344656611-0773d8dbbe2c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8cHJvcGVydGllc3xlbnwwfHwwfHx8MA%3D%3D" class="img-rounded img-responsive"/>
                        </div>
                    </div>
                    <div class="col-md-4">
                        <div className="image" ><div className="captioon"></div>
                            <div class="land" style={{position:'absolute', zIndex:'10'}}>
                           
                            <button type="button" class="btn btn-default">For Sale</button>
                            <button type="button" class="btn btn-primary">Featured</button>
                            <div className="details">
                                <h4 id="h4">Luxury Family Home</h4>
                                <div class='d' style={{display:'flex',gap:'10px'}}>
                                    <span class="glyphicon glyphicon-bed"></span>
                                    <p>1800-1818 79th St</p>
                                  
                                </div>
                                <div class='g' style={{display:'flex',gap:'10px'}}>
                                <div class='3-details'>
                                    <div style={{display:'flex',gap:'10px'}}>
                                    <span class="glyphicon glyphicon-bed"></span>
                                    <p>4</p>
                                  <p>|</p>
                                </div>
                                
                                </div>
                                    <div class='3-details'>
                                    <div style={{display:'flex',gap:'10px'}}>
                                    <span class="glyphicon glyphicon-grain"></span>
                                    <p>4</p>
                                  <p>|</p>
                                </div>
                                
                                </div>
                                <div class='3-details'>
                                    <div style={{display:'flex',gap:'10px'}}>
                                    <span class="glyphicon glyphicon-bed"></span>
                                    <p>4</p>
                                   
                                </div><h5 className="amoun">$395,000</h5>
                                 {/* <div className="amount" >
                                   <h4 >$395,000</h4>
                                </div> */}
                                </div>
</div>
                            </div>
                             </div>
                            <img src="https://images.unsplash.com/photo-1592595896551-12b371d546d5?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fHByb3BlcnRpZXN8ZW58MHx8MHx8fDA%3D" class="img-rounded img-responsive"/>
                        </div>
                    </div><div class="col-md-4">
                        <div className="image" ><div className="captioon"></div>
                            <div class="land" style={{position:'absolute', zIndex:'10'}}>
                           
                            <button type="button" class="btn btn-default">For Sale</button>
                            <button type="button" class="btn btn-primary">Featured</button>
                            <div className="details">
                                <h4 id="h4">Luxury Family Home</h4>
                                <div class='d' style={{display:'flex',gap:'10px'}}>
                                    <span class="glyphicon glyphicon-bed"></span>
                                    <p>1800-1818 79th St</p>
                                  
                                </div>
                                <div class='g' style={{display:'flex',gap:'10px'}}>
                                <div class='3-details'>
                                    <div style={{display:'flex',gap:'10px'}}>
                                    <span class="glyphicon glyphicon-bed"></span>
                                    <p>4</p>
                                  <p>|</p>
                                </div>
                                
                                </div>
                                    <div class='3-details'>
                                    <div style={{display:'flex',gap:'10px'}}>
                                    <span class="glyphicon glyphicon-grain"></span>
                                    <p>4</p>
                                  <p>|</p>
                                </div>
                                
                                </div>
                                <div class='3-details'>
                                    <div style={{display:'flex',gap:'10px'}}>
                                    <span class="glyphicon glyphicon-bed"></span>
                                    <p>4</p>
                                   
                                </div><h5 className="amoun">$395,000</h5>
                                  {/* <div className="amount">
                                   <h4 >$395,000</h4>
                                </div> */}
                                </div>
</div>
                            </div>
                             </div>
                            <img src="https://images.unsplash.com/photo-1560185127-6ed189bf02f4?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fHByb3BlcnRpZXN8ZW58MHx8MHx8fDA%3D" class="img-rounded img-responsive"/>
                        </div>
                    </div>
                    

                </div>

            </div> 
            {/* End of Container */}

            
             <div className="container" >
                <div className="row" >
                    
                    <div class="col-md-4">
                        <div className="image" ><div className="captioon"></div>
                            <div class="land" style={{position:'absolute', zIndex:'10'}}>
                           
                            <button type="button" class="btn btn-default">For Sale</button>
                            <button type="button" class="btn btn-primary">Featured</button>
                            <div className="details">
                                <h4 id="h4">Luxury Family Home</h4>
                                <div class='d' style={{display:'flex',gap:'10px'}}>
                                    <span class="glyphicon glyphicon-bed"></span>
                                    <p>1800-1818 79th St</p>
                                  
                                </div>
                                <div class='g' style={{display:'flex',gap:'10px'}}>
                                <div class='3-details'>
                                    <div style={{display:'flex',gap:'10px'}}>
                                    <span class="glyphicon glyphicon-bed"></span>
                                    <p>4</p>
                                  <p>|</p>
                                </div>
                                
                                </div>
                                    <div class='3-details'>
                                    <div style={{display:'flex',gap:'10px'}}>
                                    <span class="glyphicon glyphicon-grain"></span>
                                    <p>4</p>
                                  <p>|</p>
                                </div>
                                
                                </div>
                                <div class='3-details'>
                                    <div style={{display:'flex',gap:'10px'}}>
                                    <span class="glyphicon glyphicon-bed"></span>
                                    <p>4</p>
                                  
                                </div><h5 className="amoun">$395,000</h5>
                                 {/* <div className="amount">
                                   <h4 >$395,000</h4>
                                </div> */}
                                </div>
</div>
                            </div>
                             </div>
                            <img src="https://images.unsplash.com/photo-1634344656611-0773d8dbbe2c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8cHJvcGVydGllc3xlbnwwfHwwfHx8MA%3D%3D" class="img-rounded img-responsive"/>
                        </div>
                    </div>
                    <div class="col-md-4">
                        <div className="image" ><div className="captioon"></div>
                            <div class="land" style={{position:'absolute', zIndex:'10'}}>
                           
                            <button type="button" class="btn btn-default">For Sale</button>
                            <button type="button" class="btn btn-primary">Featured</button>
                            <div className="details">
                                <h4 id="h4">Luxury Family Home</h4>
                                <div class='d' style={{display:'flex',gap:'10px'}}>
                                    <span class="glyphicon glyphicon-bed"></span>
                                    <p>1800-1818 79th St</p>
                                  
                                </div>
                                <div class='g' style={{display:'flex',gap:'10px'}}>
                                <div class='3-details'>
                                    <div style={{display:'flex',gap:'10px'}}>
                                    <span class="glyphicon glyphicon-bed"></span>
                                    <p>4</p>
                                  <p>|</p>
                                </div>
                                
                                </div>
                                    <div class='3-details'>
                                    <div style={{display:'flex',gap:'10px'}}>
                                    <span class="glyphicon glyphicon-grain"></span>
                                    <p>4</p>
                                  <p>|</p>
                                </div>
                                
                                </div>
                                <div class='3-details'>
                                    <div style={{display:'flex',gap:'10px'}}>
                                    <span class="glyphicon glyphicon-bed"></span>
                                    <p>4</p>
                                   
                                </div><h5 className="amoun">$395,000</h5>
                                 {/* <div className="amount" >
                                   <h4 >$395,000</h4>
                                </div> */}
                                </div>
</div>
                            </div>
                             </div>
                            <img src="https://images.unsplash.com/photo-1592595896551-12b371d546d5?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fHByb3BlcnRpZXN8ZW58MHx8MHx8fDA%3D" class="img-rounded img-responsive"/>
                        </div>
                    </div><div class="col-md-4">
                        <div className="image" ><div className="captioon"></div>
                            <div class="land" style={{position:'absolute', zIndex:'10'}}>
                           
                            <button type="button" class="btn btn-default">For Sale</button>
                            <button type="button" class="btn btn-primary">Featured</button>
                            <div className="details">
                                <h4 id="h4">Luxury Family Home</h4>
                                <div class='d' style={{display:'flex',gap:'10px'}}>
                                    <span class="glyphicon glyphicon-bed"></span>
                                    <p>1800-1818 79th St</p>
                                  
                                </div>
                                <div class='g' style={{display:'flex',gap:'10px'}}>
                                <div class='3-details'>
                                    <div style={{display:'flex',gap:'10px'}}>
                                    <span class="glyphicon glyphicon-bed"></span>
                                    <p>4</p>
                                  <p>|</p>
                                </div>
                                
                                </div>
                                    <div class='3-details'>
                                    <div style={{display:'flex',gap:'10px'}}>
                                    <span class="glyphicon glyphicon-grain"></span>
                                    <p>4</p>
                                  <p>|</p>
                                </div>
                                
                                </div>
                                <div class='3-details'>
                                    <div style={{display:'flex',gap:'10px'}}>
                                    <span class="glyphicon glyphicon-bed"></span>
                                    <p>4</p>
                                   
                                </div><h5 className="amoun">$395,000</h5>
                                  {/* <div className="amount">
                                   <h4 >$395,000</h4>
                                </div> */}
                                </div>
</div>
                            </div>
                             </div>
                            <img src="https://images.unsplash.com/photo-1560185127-6ed189bf02f4?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fHByb3BlcnRpZXN8ZW58MHx8MHx8fDA%3D" class="img-rounded img-responsive"/>
                        </div>
                    </div>
                    

                </div>

            </div> 
            {/* End of container */}

            <div className="container" >
                <div className="row" >
                    
                    <div class="col-md-4">
                        <div className="image" ><div className="captioon"></div>
                            <div class="land" style={{position:'absolute', zIndex:'10'}}>
                           
                            <button type="button" class="btn btn-default">For Sale</button>
                            <button type="button" class="btn btn-primary">Featured</button>
                            <div className="details">
                                <h4 id="h4">Luxury Family Home</h4>
                                <div class='d' style={{display:'flex',gap:'10px'}}>
                                    <span class="glyphicon glyphicon-bed"></span>
                                    <p>1800-1818 79th St</p>
                                  
                                </div>
                                <div class='g' style={{display:'flex',gap:'10px'}}>
                                <div class='3-details'>
                                    <div style={{display:'flex',gap:'10px'}}>
                                    <span class="glyphicon glyphicon-bed"></span>
                                    <p>4</p>
                                  <p>|</p>
                                </div>
                                
                                </div>
                                    <div class='3-details'>
                                    <div style={{display:'flex',gap:'10px'}}>
                                    <span class="glyphicon glyphicon-grain"></span>
                                    <p>4</p>
                                  <p>|</p>
                                </div>
                                
                                </div>
                                <div class='3-details'>
                                    <div style={{display:'flex',gap:'10px'}}>
                                    <span class="glyphicon glyphicon-bed"></span>
                                    <p>4</p>
                                  
                                </div><h5 className="amoun">$395,000</h5>
                                 {/* <div className="amount">
                                   <h4 >$395,000</h4>
                                </div> */}
                                </div>
</div>
                            </div>
                             </div>
                            <img src="https://images.unsplash.com/photo-1634344656611-0773d8dbbe2c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8cHJvcGVydGllc3xlbnwwfHwwfHx8MA%3D%3D" class="img-rounded img-responsive"/>
                        </div>
                    </div>
                    <div class="col-md-4">
                        <div className="image" ><div className="captioon"></div>
                            <div class="land" style={{position:'absolute', zIndex:'10'}}>
                           
                            <button type="button" class="btn btn-default">For Sale</button>
                            <button type="button" class="btn btn-primary">Featured</button>
                            <div className="details">
                                <h4 id="h4">Luxury Family Home</h4>
                                <div class='d' style={{display:'flex',gap:'10px'}}>
                                    <span class="glyphicon glyphicon-bed"></span>
                                    <p>1800-1818 79th St</p>
                                  
                                </div>
                                <div class='g' style={{display:'flex',gap:'10px'}}>
                                <div class='3-details'>
                                    <div style={{display:'flex',gap:'10px'}}>
                                    <span class="glyphicon glyphicon-bed"></span>
                                    <p>4</p>
                                  <p>|</p>
                                </div>
                                
                                </div>
                                    <div class='3-details'>
                                    <div style={{display:'flex',gap:'10px'}}>
                                    <span class="glyphicon glyphicon-grain"></span>
                                    <p>4</p>
                                  <p>|</p>
                                </div>
                                
                                </div>
                                <div class='3-details'>
                                    <div style={{display:'flex',gap:'10px'}}>
                                    <span class="glyphicon glyphicon-bed"></span>
                                    <p>4</p>
                                   
                                </div><h5 className="amoun">$395,000</h5>
                                 {/* <div className="amount" >
                                   <h4 >$395,000</h4>
                                </div> */}
                                </div>
</div>
                            </div>
                             </div>
                            <img src="https://images.unsplash.com/photo-1592595896551-12b371d546d5?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fHByb3BlcnRpZXN8ZW58MHx8MHx8fDA%3D" class="img-rounded img-responsive"/>
                        </div>
                    </div><div class="col-md-4">
                        <div className="image" ><div className="captioon"></div>
                            <div class="land" style={{position:'absolute', zIndex:'10'}}>
                           
                            <button type="button" class="btn btn-default">For Sale</button>
                            <button type="button" class="btn btn-primary">Featured</button>
                            <div className="details">
                                <h4 id="h4">Luxury Family Home</h4>
                                <div class='d' style={{display:'flex',gap:'10px'}}>
                                    <span class="glyphicon glyphicon-bed"></span>
                                    <p>1800-1818 79th St</p>
                                  
                                </div>
                                <div class='g' style={{display:'flex',gap:'10px'}}>
                                <div class='3-details'>
                                    <div style={{display:'flex',gap:'10px'}}>
                                    <span class="glyphicon glyphicon-bed"></span>
                                    <p>4</p>
                                  <p>|</p>
                                </div>
                                
                                </div>
                                    <div class='3-details'>
                                    <div style={{display:'flex',gap:'10px'}}>
                                    <span class="glyphicon glyphicon-grain"></span>
                                    <p>4</p>
                                  <p>|</p>
                                </div>
                                
                                </div>
                                <div class='3-details'>
                                    <div style={{display:'flex',gap:'10px'}}>
                                    <span class="glyphicon glyphicon-bed"></span>
                                    <p>4</p>
                                   
                                </div><h5 className="amoun">$395,000</h5>
                                  {/* <div className="amount">
                                   <h4 >$395,000</h4>
                                </div> */}
                                </div>
</div>
                            </div>
                             </div>
                            <img src="https://images.unsplash.com/photo-1560185127-6ed189bf02f4?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fHByb3BlcnRpZXN8ZW58MHx8MHx8fDA%3D" class="img-rounded img-responsive"/>
                        </div>
                    </div>
                    

                </div>

            </div>
            {/* end of container */}

    </div>
  )
}
