import axios from "axios"
import { useState } from "react"
import { useNavigate } from "react-router-dom"
import Footer from "../components/Footer"

const Login=()=>
{
    <style>


    </style>



      const[ UserId ,setUserId]=useState("")
      const[ Role ,setRole]=useState("")
      const[ message ,setMessage]=useState("")
      const navigate = useNavigate();

     const handleLogin=async(e)=>{
        e.preventDefault();
         try{
        const response =await axios.post("http://localhost:5192/Api/User/LoginUser",
            {
                UserId :UserId,
                Role:Role
            }
        );
    
    console.log( response.data);

 if (!response.data || response.data.message === "Invalid UserId or Role") {
      alert("Invalid UserId or Role! Please try again.");
      return; // stop further execution
    }
        setMessage(response.data.message);
        localStorage.setItem("UserId",response.data.UserId);
        localStorage.setItem("Role",response.data.Role);
          
  

    if(Role ==="Admin")
        {

       //localStorage.setItem("UserId", response.data.UserId);
            navigate("/admin")
        }
         if(Role ==="Manager")
        {
            navigate("/manager")
        }
         if(Role ==="Employee")
        {
            navigate("/employee")
        }
    
} catch (error) {
    setMessage("Invalid userId or Role")
}      
     }
    return(
<div style={{display:"flex", flexDirection:"column",alignItems:"center",backgroundColor:"  #1A3E5D", height:"100vh", color:"white"}}>
       
        <h2  style={{fontWeight:"bold", marginBottom:"80px",fontSize:"40px"}}>Leave Management And Approval System</h2>
         <div style={{width:"40%",padding:"15px",backgroundColor:" #E3F9F9", height:"50%",marginBottom:"50px",borderRadius:"7px", color:"black"}}>
            <h1>LOGIN </h1>
        <form onSubmit={handleLogin} style={{ width:"100%"}}>
            <div style={{marginBottom:"15px",padding:"15px"}}>
                <label style={{display:"flex",fontWeight:"bold",fontSize:"15px"}}>User ID</label><br/>
                <input type="text" placeholder="Enter UserID" value ={UserId} onChange={(e)=>setUserId(e.target.value)}required style={{width:"90%",height:"27px",borderRadius:"2px",border :"1px solid black",marginTop:"1px",borderRadius:"5px"}}/><br/>
            </div>
            <div style={{marginBottom:"50px",padding:"10px"}}> 
                <label style={{display:"flex",fontWeight:"bold",fontSize:"15px"}} >Role</label><br/>
                 <select style={{ width:"90%",borderRadius:"2px",border :"1px solid black",height:"30px" ,marginTop:"1px",borderRadius:"5px"}} value ={Role} onChange={(e)=>setRole(e.target.value)}required >
                    <option>Select an option</option>
                    <option>Admin</option>
                    <option>Manager</option>
                    <option>Employee</option>
                </select><br></br>
            </div>
            <button type="submit" style={{ width:"90%",padding:"3px",backgroundColor:"#4B8DA8",color:"white",fontWeight:"bold" ,height:"40px",borderRadius:"10px",marginTop:"15px",fontSize:"20px",color:"white"}}>LOGIN</button>
        </form>
        <p>{message}</p>
        </div>
        <Footer/>
        </div>
    )
}
export  default Login;