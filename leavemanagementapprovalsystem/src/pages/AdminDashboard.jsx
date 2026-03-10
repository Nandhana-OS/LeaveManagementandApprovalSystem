import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import FormCard from "../components/FormCard";
import Cards from "../components/Cards";
import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Footer from "../components/Footer";


const AdminDashboard = () => {

  const [showForm, setShowForm] = useState(false);
  const [formTitle, setFormTitle] = useState("");
  const [formData, setFormData] = useState({});
  const [apiResponse, setApiResponse] = useState(null);
  const navigate=useNavigate();

  // const loggedInUserId = localStorage.getItem("UserId");

  const handleCardClick = (tittle) => {
    setFormTitle(tittle);
    setShowForm(true);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    try {
      let response;

      switch (formTitle) {
        case "Create User":
          
          response = await axios.post("http://localhost:5192/Api/User/CreateUserAddBalance", formData);
          break;
        case "Update Role":
         
          response = await axios.post("http://localhost:5192/Api/User/UpdateRole", formData);
          break;
          break;
        case "Disable User":
          
          response = await axios.post("http://localhost:5192/Api/User/DisableUser", formData);
          break;

        case "Create Leave Type":
          
          const payload = {
      ...formData,
      IsActive: formData.IsActive === "true",
      IsDeleted: formData.IsDeleted === "true",
      
    };
  console.log("Sending payload to backend:", payload);
    response = await axios.post(
      "http://localhost:5192/Api/LeaveType/CreateLeaveType",
      payload
    );

    break;
          
         
        case "View all request":
          if (!formData.UserId) {
            alert("Please enter a User ID");
            return;
          }
          
          response = await axios.get("http://localhost:5192/Api/LeaveType/AdminManagerViewAllRequest", {
            params: {
              UserId: formData.UserId,
              pageNumber: formData.pageNumber || 1,
              pageSize: formData.pageSize || 10
            }
          });
          break;

        case "Delete Leave type":
         
          response = await axios.post("http://localhost:5192/Api/LeaveType/DeleteLeaveType", formData);
          break;

        case "Notifications":
          if (!formData.UserId) {
            alert("Please enter a User ID");
            return;
          }
          console.log("Fetching notifications for UserId:", formData.UserId);
         
          response = await axios.get("http://localhost:5192/Api/Notification/GetNotification", {
            params: {
              UserId: formData.UserId,
              pageNumber: formData.pageNumber || 1,
              pageSize: formData.pageSize || 10
            }
          });
          break;
          case "Read Notifications":
          if (!formData.NotificationId) {
            alert("Please enter a NotificationId");
            return;
          }
          console.log("Fetching notifications for UserId:", formData.NotificationId);
         
          response = await axios.get(`http://localhost:5192/Api/Notification/MarkAsRead/${formData.NotificationId}`);
          break;
          case "Total User":
         
          response = await axios.get("http://localhost:5192/Api/User/TotalUsers", formData);
          break;

        default:
          console.log("No API for this form");
          break;
      }

      if (response) {
        console.log(`${formTitle} response:`, response.data);

        
        if (formTitle === "View all request" || formTitle === "Notifications"|| formTitle === "Read Notifications" || formTitle === "Total User"  ) {
          setApiResponse(response.data);
        } else {
          setApiResponse(null); // hide response for POST
          //alert(`${formTitle} completed successfully`);
        }
      }

      setShowForm(false);
      setFormData({});
    } catch (error) {
      console.error(`${formTitle} error:`, error);
      alert(`Error performing ${formTitle}. Please try again.`);
    }
  };

  const getFields = (tittle) => {
    switch (tittle) {
      case "Create User":
        return [
           { name: "AdminId", type: "text", placeholder: "AdminId", value: formData.AdminId || "", onChange: handleChange },
          { name: "UserName", type: "text", placeholder: "UserName", value: formData.UserName || "", onChange: handleChange },
          { name: "Email", type: "text", placeholder: "Email", value: formData.Email || "", onChange: handleChange },
          { name: "Role", type: "text", placeholder: "role", value: formData.Role || "", onChange: handleChange },

        ];
      case "Update Role":
        return [
          { name: "AdminId", type: "text", placeholder: "AdminId", value: formData.AdminId || "", onChange: handleChange },
          { name: "UserId", type: "text", placeholder: "User ID", value: formData.UserId || "", onChange: handleChange },
          { name: "Role", type: "text", placeholder: "role", value: formData.Role || "", onChange: handleChange },

        ];
      case "Disable User":
        return [
          { name: "AdminId", type: "text", placeholder: "AdminId", value: formData.AdminId || "", onChange: handleChange },
          { name: "UserId", type: "text", placeholder: "User ID", value: formData.UserId || "", onChange: handleChange },
        ];
      case "Create Leave Type":
        return [
          { name: "AdminId", type: "text", placeholder: "AdminId", value: formData.AdminId || "", onChange: handleChange },
          { name: "LeaveName", type: "text", placeholder: "Leave Name", value: formData.LeaveName || "", onChange: handleChange },
          { name: "AllotedDays", type: "number", placeholder: "AllotedDays", value: formData.AllotedDays || "", onChange: handleChange },
          { name: "IsActive", type: "text", placeholder: "IsActive (true/false)", value: formData.IsActive || "", onChange: handleChange },
          { name: "IsDeleted", type: "text", placeholder: "IsDeleted(true/false)", value: formData.IsDeleted || "", onChange: handleChange },
        ];
      case "View all request":
        return [
          { name: "UserId", type: "text", placeholder: "User ID", value: formData.UserId || "", onChange: handleChange },
          { name: "pageNumber", type: "text", placeholder: "pagenumber", value: formData.pageNumber || "", onChange: handleChange },
          { name: "pageSize", type: "text", placeholder: "pagesize ", value: formData.pageSize || "", onChange: handleChange },
        ];
      case "Delete Leave type":
        return [
          { name: "AdminId", type: "text", placeholder: "AdminId", value: formData.AdminId || "", onChange: handleChange },
          { name: "LeaveId", type: "text", placeholder: "Leave ID", value: formData.LeaveId || "", onChange: handleChange },
        ];
      case "Notifications":
        return [
          { name: "UserId", type: "text", placeholder: "User ID", value: formData.UserId || "", onChange: handleChange },
          { name: "pageNumber", type: "text", placeholder: "pagenumber", value: formData.pageNumber || "", onChange: handleChange },
          { name: "pageSize", type: "text", placeholder: "pagesize ", value: formData.pageSize || "", onChange: handleChange },
        ];
        case "Read Notifications":
        return [
          { name: "NotificationId", type: "text", placeholder: "Notification ID", value: formData.NotificationId || "", onChange: handleChange },
        ];
      default:
        return [];
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "105vh" }}>
     
      <Header />

      {/* Page */}
      <div style={{ display: "flex", flex: 1 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "0px", height: "87vh", justifyContent:"flex-start", width: "400px", margin: "0px",alignItems:"flex-start" }}>
          {/* Sidebar */}
          <Sidebar tittle="Profile " />
          <Sidebar tittle="Settings" />
          <Sidebar tittle="LogOut " onClick={()=>{
              localStorage.removeItem("UserId");
            navigate("/")
          }} />

        </div>
        {/* Cards*/}
        <div
          style={{
            display: "flex",
            padding: "20px",
            columnGap: "20px",
            rowGap: "1px",
            flex: 1,
            marginLeft: "10px",
            height: "800px",
            marginTop: "50px"
          }}
        >
          {/* <Cards tittle="Total User" onClick={handleCardClick} /> */}
          <Cards tittle="Create User" onClick={handleCardClick} />
          <Cards tittle="Update Role" onClick={handleCardClick} />
          <Cards tittle="Disable User" onClick={handleCardClick} />
          <Cards tittle="Create Leave Type" onClick={handleCardClick} />
          <Cards tittle="View all request" onClick={handleCardClick} />
          <Cards tittle="Delete Leave type" onClick={handleCardClick} />
          <Cards tittle="Notifications" onClick={handleCardClick} />
          <Cards tittle="Read Notifications" onClick={handleCardClick} />


           {apiResponse && apiResponse.data && apiResponse.data.length > 0 && (
  <div
    style={{
      position: "fixed",       
      top: "50%",             
      left: "50%",             
      transform: "translate(-50%, -50%)", 
      background: "#fff",
      padding: "20px",
      borderRadius: "10px",
      boxShadow: "0px 4px 15px rgba(0,0,0,0.3)",
      zIndex: 1000,
      maxHeight: "80vh",
      overflowY: "auto",
      width: "80%"
    }}
  >
    {/* Close button */}
    <button
      onClick={() => setApiResponse(null)}
      style={{
        position: "absolute",
        top: "10px",
        right: "10px",
        background: "#ff4d4f",
        color: "#fff",
        border: "none",
        borderRadius: "5px",
        padding: "5px 10px",
        cursor: "pointer"
      }}
    >
      X
    </button>

    
    <table style={{ width: "100%", borderCollapse: "collapse", marginTop: "20px" }}>
      <thead>
        <tr>
          {Object.keys(apiResponse.data[0]).map((key) => (
            <th key={key} style={{ border: "1px solid #ccc", padding: "5px", background: "#f5f5f5" }}>
              {key}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {apiResponse.data.map((item, idx) => (
          <tr key={idx}>
            {Object.values(item).map((val, i) => (
              <td key={i} style={{ border: "1px solid #ccc", padding: "5px" }}>
                {typeof val === "boolean" ? (val ? "Yes" : "No") : val}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
)}

        </div>
      </div>
      {showForm && (
        <FormCard
          title={formTitle}
          fields={getFields(formTitle)}
          onSubmit={handleSubmit}
          onClose={() => { setShowForm(false); setFormData({}); }}
        />
      )}
      <Footer/>
    </div>
  )
}
export default AdminDashboard;