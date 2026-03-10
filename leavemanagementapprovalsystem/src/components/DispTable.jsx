const DispTable=() =>
    {
        {apiResponse && apiResponse.data && apiResponse.data.length > 0 && (
  <div
    style={{
      position: "fixed",       // overlays on top of everything
      top: "50%",              // vertical center
      left: "50%",             // horizontal center
      transform: "translate(-50%, -50%)", // center perfectly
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

    {/* Table */}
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
                {val}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
)}}