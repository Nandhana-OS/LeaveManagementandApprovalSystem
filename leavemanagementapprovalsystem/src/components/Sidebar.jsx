const Sidebar = ({tittle ,onClick}) => {
    return (
        
        <div 
        onClick= {() => onClick(tittle)}
        style={{
            
            backgroundColor: "rgb(166, 210, 240)",
            width: "100%",
            height: "90vh",
            fontSize: "large",
            display: "flex",
            // gap:"25px",
            flexDirection: "column",
            justifyContent: "flex-start", 
            alignItems: "center",
            margin:"0px",
            padding: "0px",
            boxSizing: "border-box",
            

        }}>
            

          <div>{tittle}</div>
            
        </div>
    );
};

export default Sidebar;