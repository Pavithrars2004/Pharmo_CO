function Prescriptions() {
  return (
    <div className="page">
      <h2>Prescription Management</h2>

      <div className="card">
        <p>Upload and store your prescriptions securely.</p>
        <input type="file" />
        <p style={{ marginTop: "10px", color: "gray" }}>
          Uploaded prescriptions will be shown here.
        </p>
      </div>
    </div>
  );
}

export default Prescriptions;
