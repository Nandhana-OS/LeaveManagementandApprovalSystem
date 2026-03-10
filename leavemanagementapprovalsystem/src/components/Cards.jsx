const Cards = ({tittle ,onClick}) => {
    return (
        <div 
        onClick={() =>onClick(tittle)}
        style={{
            width: "36%",
            height: "50%",
            display: "flex",
            flexDirection:"column",
            alignItems: "center",
            justifyContent: "center",
            margin: "10px",
            borderRadius: "12px",
            color: "#fff",
            fontFamily: "Arial, sans-serif",
            fontSize: "15px",
            textAlign: "center",
            overflow: "hidden",
            cursor: "pointer",
            background: "linear-gradient(145deg, #2891ce, #383838)",
            border: "2px solid #646cff",
            
        }}>
        <h1>{tittle}</h1>
        </div>
    );
};

export default Cards;