
import React, {useState} from "react";
import "../Nav Sections/Members.css"

export default function Members() {

      const [selectedImage, setSelectedImage] = useState("null");

  // Sample image data
  const images = [
    {
      id: 1,
      src: "https://tovanidesign.com/wp-content/uploads/2019/02/C-_Users_Chrystina_Dropbox_tovani-design_size-examples-of-portraits_for-web_1-1-aspect-ratio-prints-at-square-for-social-media-for-web-photo-by-chrysti-tovani.jpg",
      title: "Modern Apartment",
      description: "A cozy modern apartment with city views  With over 15 years of experience in luxury real estate, Sarah specializes in high-end residential properties and investment opportunities. Her dedication to client satisfaction has earned her numerous industry awards.",
    },
    {
      id: 2,
      src: "https://images.unsplash.com/photo-1560185008-5f0bb1866cab?w=500",
      title: "Luxury Villa",
      description: "A luxury villa with a private pool and garden.",
    },
    {
      id: 3,
      src: "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?w=500",
      title: "Beach House",
      description: "A beautiful beachfront house with open living space.",
    },
  ];

    // Handle modal open
  const handleView = (image) => {
    setSelectedImage(image);
    const modal = new window.bootstrap.Modal(
      document.getElementById("imageModal")
    );
    modal.show();
  };

  return (
    <div>
        <div className="container">
            <div className="col-md-12 members">
                <h1> Meet Our Expert Team</h1>
                <p>
                   
Our dedicated team of real estate professionals brings decades of combined 
experience to help you navigate your property journey with confidence. From first-time homebuyers to seasoned investors, our agents specialize in residential sales, commercial properties, luxury estates, and investment opportunities across the region. Each member of our team is committed to providing personalized service, in-depth market knowledge, and unwavering support throughout every transaction. Whether you're buying your dream home, selling a property, or building an investment portfolio, our experienced professionals are here to turn your real estate goals into reality. 
Contact us today to connect with an agent who understands your unique needs
                </p>
            </div>
        </div>

        
            



<div className="container">
    <div className="row">
         <div className="col-md-4" >{images.map((img) => (
          <div class="card"  data-toggle="modal" data-target="#myModal">
        <div class="card-img" onClick={() => handleView(img)}>
              <img
                src={img.src}
                alt={img.title}
                className="card-img-top"
                style={{ height: "220px", objectFit: "cover" }}
              />
        </div>
        <div class="card-content">
            <h2 class="card-title">Michael Chene</h2>
               <p class="card-text">Senior Real Estate Broker</p>
            <p class="card-description">
              With over 15 years of experience in luxury real estate, Sarah specializes in high-end 
              residential properties and investment opportunities. 
              Her dedication to client satisfaction has earned her numerous industry awards
            </p>
</div>
        </div> ))}
    </div>       


 <div className="col-md-4">
            
           <div class="card">
        <div class="card-img">
            <img class="card-img" src="https://upload.wikimedia.org/wikipedia/commons/a/af/Official_portrait_of_Rt_Hon_Priti_Patel_MP_crop_3.jpg" alt="Card image cap"/>
        </div>
        <div class="card-content">
            <h2 class="card-title">Sarah Johnson</h2>
               <p class="card-text">Commercial Property Specialist</p>
            <p class="card-description">
              With over 15 years of experience in luxury real estate, Sarah specializes in high-end 
              residential properties and investment opportunities. 
              Her dedication to client satisfaction has earned her numerous industry awards
            </p>

        </div>
    </div>
        </div>

        <div className="col-md-4">
            
           <div class="card">
        <div class="card-img">
            <img class="card-img" src="https://tovanidesign.com/wp-content/uploads/2019/02/C-_Users_Chrystina_Dropbox_tovani-design_size-examples-of-portraits_for-web_1-1-aspect-ratio-prints-at-square-for-social-media-for-web-photo-by-chrysti-tovani.jpg" alt="Card image cap"/>
        </div>
        <div class="card-content">
            <h2 class="card-title">David Thompson</h2>
               <p class="card-text">First-Time Homebuyer Advocate</p>
            <p class="card-description">
             David is passionate about helping first-time homebuyers navigate the real estate market.
         Hus patient approach and market knowledge make the home buying process smooth and stress-free
            </p>

        </div>
    </div>
        </div>

        <div className="col-md-4">
            
           <div class="card">
        <div class="card-img">
            <img class="card-img" src="https://s3-media0.fl.yelpcdn.com/bphoto/7j6VO3zW_lGjAMxzmnODrw/348s.jpg" alt="Card image cap"/>
        </div>
        <div class="card-content">
            <h2 class="card-title">Michael Thompson</h2>
               <p class="card-text">Investment Property Advisor</p>
            <p class="card-description">
            Michael focuses exclusively on income-generating properties, with a portfolio of multi-family units, rental homes, and vacation properties. He's helped clients build portfolios worth over $60 million, providing comprehensive analysis on cash flow, appreciation potential, and property management. His data-driven approach maximizes returns for both new and experienced investors.</p>
       

        </div>
    </div>
        </div>
        <div className="col-md-4">
            
           <div class="card">
        <div class="card-img">
            <img class="card-img" src="https://members-api.parliament.uk/api/Members/1571/Portrait?cropType=OneOne" alt="Card image cap"/>
        </div>
        <div class="card-content">
            <h2 class="card-title">Bob Brown</h2>
               <p class="card-text">New Construction & Development Expert</p>
            <p class="card-description">
              Michael focuses exclusively on income-generating properties, with a portfolio of 
              multi-family units, rental homes, and vacation properties. He's helped clients build 
              portfolios worth over $60 million, providing comprehensive analysis on cash flow, appreciation potential, and property management. 
              His data-driven approach maximizes returns for both new and experienced investors. </p>

        </div>
    </div>
        </div>
        <div className="col-md-4">
            
           <div class="card">
        <div class="card-img">
            <img class="card-img" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRMaj7kFUL12lQGlgJB3x6avPlobHb7x76sclq22rInDDgnAfLH1KbMby38yxijpjGznrU&usqp=CAU" alt="Card image cap"/>
        </div>
        <div class="card-content">
            <h2 class="card-title">Anthony Ampong</h2>
               <p class="card-text">Senior Real Estate Broker</p>
            <p class="card-description">
                          Anthony focuses exclusively on income-generating properties, with a portfolio of 
              multi-family units, rental homes, and vacation properties. He's helped clients build 
              portfolios worth over $60 million, providing comprehensive analysis on cash flow, appreciation potential, and property management. 
              His data-driven approach maximizes returns for both new and experienced investors.
            </p>

        </div>
    </div>
{/* Modal */}
    <div class="modal fade" id="myModal" tabindex="-1" role="dialog" aria-labelledby="myModalLabel">
  <div class="modal-dialog" role="document">
    <div class="modal-content">
      <div class="modal-header">
          <h5 className="modal-title" id="imageModalLabel">  {selectedImage ? selectedImage.title : "Image Details"}</h5>
        <button type="button" class="close" data-dismiss="modal" aria-label="Close"><span aria-hidden="true">&times;</span></button>
        <h4 class="modal-title" id="myModalLabel">Modal title</h4>
      </div>
      <div class="modal-body">
      {selectedImage && (
                <>
                  <img
                    src={selectedImage.src}
                    alt={selectedImage.title}
                    className="img-fluid rounded mb-3"
                    style={{ maxHeight: "400px", objectFit: "cover" }}
                  />
                  <p className="text-muted">{selectedImage.description}</p>
                </>
              )}
      </div>
      <div class="modal-footer">
        <button type="button" class="btn btn-default" data-dismiss="modal">Close</button>
        <button type="button" class="btn btn-primary">Save changes</button>
      </div>
    </div>
  </div>
</div>
      
        

        {/* <div className="col-md-2">
            
                  <div class="card-1">
  <img class="card-img" src="https://upload.wikimedia.org/wikipedia/commons/a/af/Official_portrait_of_Rt_Hon_Priti_Patel_MP_crop_3.jpg" alt="Card image cap"/>
  <div class="card-body">
    <h4 class="card-title">Sarah Johnson </h4>
    <p class="card-text">Commercial Property Specialist</p>
    <p>Michael brings 12 years of expertise in commercial real estate transactions. He has successfully closed over $200M in deals and excels at identifying prime investment opportunities for his clients</p>
  
  </div>
  
            </div>
          

        </div>

         <div className="col-md-2">
            
            <div class="card-1" >
  <img class="card-img" src="https://tovanidesign.com/wp-content/uploads/2019/02/C-_Users_Chrystina_Dropbox_tovani-design_size-examples-of-portraits_for-web_1-1-aspect-ratio-prints-at-square-for-social-media-for-web-photo-by-chrysti-tovani.jpg" alt="Card image cap"/>
  <div class="card-body">
 <h4 class="card-title">David Thompson </h4>
    <p class="card-text">First-Time Homebuyer Advocate</p>
    <p>David is passionate about helping first-time homebuyers navigate the real estate market.
         Hus patient approach and market knowledge make the home buying process smooth and stress-free</p>
  </div>
  
</div>
        </div>
         <div className="col-md-2">
            
            <div class="card-1" >
  <img class="card-img" src="https://s3-media0.fl.yelpcdn.com/bphoto/7j6VO3zW_lGjAMxzmnODrw/348s.jpg" alt="Card image cap"/>
  <div class="card-body">
     <h4 class="card-title">Michael Thompson </h4>
    <p class="card-text">Investment Property Advisor</p>
    <p>
Michael focuses exclusively on income-generating properties, with a portfolio of multi-family units, rental homes, and vacation properties. He's helped clients build portfolios worth over $60 million, providing comprehensive analysis on cash flow, appreciation potential, and property management. His data-driven approach maximizes returns for both new and experienced investors.</p>
  </div>
  
</div>
        </div>
         <div className="col-md-2">
            
            <div class="card-1" >
  <img class="card-img" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRMaj7kFUL12lQGlgJB3x6avPlobHb7x76sclq22rInDDgnAfLH1KbMby38yxijpjGznrU&usqp=CAU" alt="Card image cap"/>
  <div class="card-body">
 <h4 class="card-title">Bob Brown </h4>
    <p class="card-text"> New Construction & Development Expert</p>
    <p>
Bob specializes in pre-construction sales and newly built homes, maintaining relationships with top developers across the region. His portfolio showcases modern smart homes, eco-friendly developments, and custom-built properties. With 10 years in new construction, Bob offers clients early access to exclusive developments and expert guidance on customization options and builder negotiations.</p>
  </div>
  
</div>
        </div>
         <div className="col-md-1"></div>
    </div> */}
    
    </div>
     </div>
        </div>
     
    </div>
  )
}
