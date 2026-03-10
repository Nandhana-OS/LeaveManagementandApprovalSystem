import { useState } from "react";
import Cards from "../components/Cards";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import axios from "axios";
import FormCard from "../components/FormCard";
import { useNavigate } from "react-router-dom";
import Footer from "../components/Footer";

const ManagerDashboard = () => {


  const [showForm, setShowForm] = useState(false);
  const [formTitle, setFormTitle] = useState("");
  const [formData, setFormData] = useState({});
  const [apiResponse, setApiResponse] = useState(null);
  const tableData = apiResponse?.data || []; 
  const navigate=useNavigate();

  const handleCardClick = (title) => {
    setFormTitle(title);
    setShowForm(true);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    try {
      let response;

      switch (formTitle) {
        case "Approve /Reject Leave":


          const payload = {
      ...formData,
      IsApproved: formData.IsApproved === "true"
    };
  console.log("Sending payload to backend:", payload);
    response = await axios.post(
      "http://localhost:5192/Api/LeaveType/ApproveRejectRequest",
      payload
    );

    break;
        case "View Team Leave Calender":
          if (!formData.UserId) {
            alert("Please enter a User ID");
            return;
          }
           console.log("Calendar Params:", formData);
    
          response = await axios.get("http://localhost:5192/Api/LeaveType/ManagerViewLeaveCalender", {
            params: {
              UserId: formData.UserId,
              pageNumber: formData.pageNumber || 1,
              pageSize: formData.pageSize || 10
            }
          });
          break;

        case "Send Back for Correction":
     
          response = await axios.post("http://localhost:5192/Api/LeaveType/SendBackForCorrection",formData);
          break;

          case "Request Leave":
      
          response = await axios.post("http://localhost:5192/Api/LeaveType/LeaveRequest", formData);
          break;

        case "Cancel Leave":
         
          response = await axios.post("http://localhost:5192/Api/LeaveType/CancelLeaveRequest", formData);
          break;
        case "Leave Balance":
          if (!formData.UserId) {
            alert("Please enter a User ID");
            return;
          }
          
          response = await axios.get("http://localhost:5192/Api/LeaveType/UserViewBalance", {
            params: {
              UserId: formData.UserId,
              pageNumber: formData.pageNumber || 1,
              pageSize: formData.pageSize || 10
            }
          });
          break;
        case "Notifications":
          if (!formData.UserId) {
            alert("Please enter a User ID");
            return;
          }
       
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
          case "Status":
          if (!formData.Status) {
            alert("Please enter a Status");
            return;
          }
       
          response = await axios.get("http://localhost:5192/Api/LeaveType/Leavelog", {
            params: {
              Status: formData.Status,
              pageNumber: formData.pageNumber || 1,
              pageSize: formData.pageSize || 10
            }
          });

        default:
          console.log("No API for this form");
          break;
      }

      if (response) {
        console.log(`${formTitle} response:`, response.data);

          if (formTitle === "Leave Balance" || formTitle === "Notifications"||formTitle === "View Team Leave Calender" || formTitle === "ReadNotifications"||formTitle === "Status") {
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

  const getFields = (title) => {
    switch (title) {
      case "Approve /Reject Leave":
        return [
          { name: "RequestId", type: "text", placeholder: "RequestId", value: formData.RequestId || "", onChange: handleChange },
          { name: "ManagerId", type: "text", placeholder: "ManagerId", value: formData.ManagerId || "", onChange: handleChange },
          { name: "IsApproved", type: "text", placeholder: "IsApproved (true/false)", value: formData.IsApproved || "", onChange: handleChange },
        ];
      case "View Team Leave Calender":
        return [
          { name: "UserId", type: "text", placeholder: "Manager ID", value: formData.UserId || "", onChange: handleChange },
          { name: "pageNumber", type: "text", placeholder: "pagenumber", value: formData.pageNumber || "", onChange: handleChange },
          { name: "pageSize", type: "text", placeholder: "pagesize ", value: formData.pageSize || "", onChange: handleChange },
        ];

      case "Send Back for Correction":
        return [
          { name: "ManagerId", type: "text", placeholder: "ManagerId", value: formData.ManagerId || "", onChange: handleChange },
          { name: "RequestId", type: "text", placeholder: " Request ID", value: formData.RequestId || "", onChange: handleChange },
          { name: "Message", type: "text", placeholder: "Message", value: formData.Message || "", onChange: handleChange },
        ];
     case "Request Leave":
        return [
          { name: "UserId", type: "text", placeholder: "UserId", value: formData.UserId || "", onChange: handleChange },
          { name: "leaveId", type: "text", placeholder: "LeaveId", value: formData.leaveId || "", onChange: handleChange },
          { name: "fromDate", type: "date", placeholder: "Start Date", value: formData.fromDate || "", onChange: handleChange },
          { name: "toDate", type: "date", placeholder: "End Date", value: formData.toDate || "", onChange: handleChange },
          { name: "reason", type: "text", placeholder: "Reason", value: formData.reason || "", onChange: handleChange },
          
        ];
      case "Cancel Leave":
        return [
          { name: "requestId", type: "text", placeholder: " Request ID", value: formData.requestId || "", onChange: handleChange },
          { name: "userId", type: "text", placeholder: "User ID", value: formData.userId || "", onChange: handleChange },
        ];
      case "Leave Balance":
        return [
          { name: "UserId", type: "text", placeholder: "User ID ", value: formData.UserId || "", onChange: handleChange },
          { name: "pageNumber", type: "text", placeholder: "pagenumber", value: formData.pageNumber || "", onChange: handleChange },
          { name: "pageSize", type: "text", placeholder: "pagesize ", value: formData.pageSize || "", onChange: handleChange },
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
        case "Status":
        return [
          { name: "Status", type: "text", placeholder: "Status", value: formData.Status || "", onChange: handleChange },
          { name: "pageNumber", type: "text", placeholder: "pagenumber", value: formData.pageNumber || "", onChange: handleChange },
          { name: "pageSize", type: "text", placeholder: "pagesize ", value: formData.pageSize || "", onChange: handleChange },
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
        {/* Sidebar */}
        < div style={{ display: "flex", flexDirection: "column", gap: "0px", height: "100vh", justifyContent: "flex-start", width: "400px", margin: "0px" }}>
          
          <Sidebar tittle="Profile " />
          <Sidebar tittle="Settings" />
          <Sidebar tittle="LogOut "onClick={()=>{
            navigate("/")
          }} />
        </div>

        {/* Cards  */}
        <div
          style={{
            display: "flex",
            // flexWrap: "wrap",
            padding: "20px",
            columnGap: "20px",
            rowGap: "1px",
            flex: 1,
            marginLeft: "10px",
            height: "800px",
            marginTop: "40px"
          }}
        >
          <Cards tittle="Approve /Reject Leave" onClick={handleCardClick} />
          <Cards tittle="View Team Leave Calender" onClick={handleCardClick} />
          <Cards tittle="Send Back for Correction" onClick={handleCardClick} />
          {/* <Cards tittle="Request Leave" onClick={handleCardClick} />
          <Cards tittle="Cancel Leave" onClick={handleCardClick} /> */}
          <Cards tittle="Leave Balance" onClick={handleCardClick} />
          <Cards tittle="Notifications" onClick={handleCardClick} />
           <Cards tittle="Read Notifications" onClick={handleCardClick} />
           <Cards tittle="Status" onClick={handleCardClick} />


{apiResponse && apiResponse.data && apiResponse.data.length > 0 && (
  <div
    style={{
      position: "fixed",       
      top: "50%",             
      left: "50%",            
      transform: "translate(-50%, -50%)", 
      padding: "20px",
      borderRadius: "10px",
      boxShadow: "0px 4px 15px rgba(0,0,0,0.3)",
      zIndex: 1000,
      maxHeight: "80vh",
      overflowY: "auto",
      width: "80%",
      backgroundColor:"white"
    }}
  >
   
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
export default ManagerDashboard;