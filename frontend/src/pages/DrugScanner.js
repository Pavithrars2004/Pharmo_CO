function DrugScanner() {
  return (
    <div className="page">
      <h2>Drug Scanner</h2>

      <div className="card">
        <p>Scan a tablet strip or medicine package.</p>
        <button style={btnStyle}>Scan Medicine</button>
        <p style={{ marginTop: "10px", color: "gray" }}>
          (OCR & AI model will be integrated in future)
        </p>
      </div>
    </div>
  );
}

const btnStyle = {
  padding: "10px 20px",
  background: "#1976d2",
  color: "white",
  border: "none",
  borderRadius: "5px"
};

export default DrugScanner;
