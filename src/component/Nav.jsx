 import React from "react";
 import "..//css/Nav.css";
 import logo from "..//images/Group 10.png"
import { Link } from "react-router-dom";

function Navbar() {
    return(
<nav class="navbar navbar-default navbar navbar-expand-lg sticky-top bg-white shadow-sm py-3"  id="design">
  <div class="container-fluid " >

    <div class="navbar-header" >
      <button type="button" class="navbar-toggle collapsed" data-toggle="collapse" data-target="#bs-example-navbar-collapse-1" aria-expanded="false">
        {/* <span class="sr-only">Toggle navigation</span> */}
        <span class="icon-bar"></span>
        <span class="icon-bar"></span>
        <span class="icon-bar"></span>
      </button>

      <div className="logo" style={{marginRight:"5em"}}>
        <a class="navbar-brand" href="#"><img src={logo} alt=""className="logo-img" />
        </a>
        <div style={{alignContent:"center"}}>
          JustHome
        </div>
      </div>
    </div>


    <div class="collapse navbar-collapse" id="bs-example-navbar-collapse-1" >
      <ul class="nav navbar-nav" >
      
        <li ><Link to="/home"> Home </Link></li>
        
         <li ><Link to="/listings">Listings</Link></li>

         <li> <Link to="/members">Members </Link></li> 

         <li > <Link to="/blogs"> Blog </Link></li>

         {/* <li> <Link to="/pages">Pages </Link></li> */}
        
         <li><Link to="/contact">Contact</Link></li>
      </ul>
      
      
      <ul class="nav navbar-nav navbar-right">
        <li><Link to="/contact">+68 685 5866</Link></li>
        <li class="dropdown">
          <a href="#" class="dropdown-toggle" data-toggle="dropdown" role="button" aria-haspopup="true" aria-expanded="false">Add Property </a>
        
        </li>
      </ul>
    </div>
  </div>
</nav>

      
    )
    
}

export default Navbar;