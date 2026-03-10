const FormCard=({ title, fields, onClose, onSubmit })=>
{
    return(
        <div
      style={{
        position: "fixed",
        top: 0, left: 0,
        width: "100%", height: "100%",
        backgroundColor: "rgba(0,0,0,0.5)",
        display: "flex", justifyContent: "center", alignItems: "center",
        zIndex: 1000,
      }}
    >
      <div
        style={{
          background: "#fff",
          padding: "20px",
          borderRadius: "10px",
          width: "500px",
          display: "flex",
          flexDirection: "column",
          gap: "10px"
        }}
      >
        <h2>{title}</h2>
        {fields.map((field) => (
          <input
            key={field.name}
            name={field.name}
            type={field.type}
            placeholder={field.placeholder}
            value={field.value}
            onChange={field.onChange}
            style={{ padding: "8px", borderRadius: "5px", border: "1px solid #ccc" }}
          />
        ))}
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: "10px" }}>
          <button
            onClick={onSubmit}
            style={{ padding: "8px 15px", backgroundColor: "dodgerblue", color: "#fff", border: "none", borderRadius: "5px" }}
          >
            Submit
          </button>
          <button
            onClick={onClose}
            style={{ padding: "8px 15px", backgroundColor: "#ccc", border: "none", borderRadius: "5px" }}
          >
            Close
          </button>
        </div>
      </div>
    </div>


    )
}
export default FormCard;