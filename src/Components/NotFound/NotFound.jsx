import React from "react";
import notFoundImage from "../../assets/1_EQisBuMOijQT8woW0Jn6pA.png";
import { Link, useNavigate } from "react-router";

const NotFound = () => {
    const navigate = useNavigate()
  const stylePage = {
    display: "flex",
    alignItems: "center",
  };
  const styleText ={
    marginTop : "-280px",
    textAlign : "center",
    color: "midnightblue",
     fontWeight:"bold",
     fontSize :"20px"
  }
  return (
   <div>
     <div style={{width:"750px", margin: "0 auto", display:"flex", flexDirection:"column", justifyContent:"center", alignItems:"center", height:"100vh",}} className="bg-notFound">
      <div style={stylePage}>
        <img style={{ width: "200px", opacity:0.2 }} src={notFoundImage} alt="" />
      </div>
    </div>
    <div style={styleText}>
        <h2>404 - Page Not Found</h2>
        <p>Oops! Page doesn’t exist</p>
        <button onClick={()=>navigate(-1)}>Go Back</button>
      </div>
      
   </div>
  );
};

export default NotFound;
