import { BrowserRouter, Routes, Route } from "react-router-dom";
import './App.css';
import FindProps from './component/FindProps';
import HomePage from './component/HomePage';
import Navbar from './component/Nav';
import WhyWork from './component/whyWork';
import FeaturedProps from './component/featuredProps';
import SecHomePage from './component/SecHomepage';
import WeUse from './component/WeUse';
import Customers from './component/Customers';
import Articles from './component/Articles';
import Download from './component/downlaod';
import Footer from './component/footer';
import Details from "./Pages/Details";
import Miami from "./Pages/Properties/Miami";
import Blogs from "./Nav Sections/Blogs";
import Pages from "./Nav Sections/Pages";
import Members from "./Nav Sections/Members";
import Listings from "./Nav Sections/Listings";
import Cont from "./Nav Sections/Cont";
import Homme from "./Nav Sections/Homme";
import List from "./Pages/List1";
import Login from "./component/Login";



// preventive maintanance-pro active
//corrective
//  bradcast domain 
function App() {
  return (
  <BrowserRouter>
  
    <div className="App">
      <Navbar />
      <Routes>
      {/* <HomePage />
      <FindProps/>
      <WhyWork/>
      <FeaturedProps/>
      <SecHomePage/>
      <WeUse/>
      <Customers/>
     <Articles/>
    <Footer/> */}
    {/* <Details/> */}

  
      <Route index element={  
        <>
        <HomePage/> 
        <FindProps/>
         <WhyWork/>
          <FeaturedProps/>
          <SecHomePage/>
          <WeUse/>
          <Customers/>
          <Download/>
         <Articles/>
         
     
     </>
     } />
      
        <Route path="/details" element={  <Details/> } /> 
        <Route path="/miami" element={  <Miami/> } />
         <Route path="/home" element={  <Homme/> } />  
        <Route path="/listings" element={  <Listings/> } />   
        <Route path="/members" element={  <Members/> } />   
        <Route path="/pages" element={  <Pages/> } />   
        <Route path="/blogs" element={  <Blogs/> } />   
        <Route path="/contact" element={  <Cont/> } />  
        <Route path="/list" element={  <List/> } />
        <Route path="/login" element={  <Login/> } />   
</Routes>
         <Footer/>
    </div>
    
    </BrowserRouter>
  );
}

export default App;
