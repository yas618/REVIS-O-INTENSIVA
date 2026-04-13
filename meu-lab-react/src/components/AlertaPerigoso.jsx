export default function AlertaPerigoso() {
  const dispararMisseis = () => alert("💥 Mísseis lançados!");

  const cardStyle = {
    background: "#fff",
    borderRadius: "20px",
    padding: "20px",
    margin: "15px auto",
    maxWidth: "400px",
    boxShadow: "0 10px 30px rgba(214, 51, 132, 0.15)",
    textAlign: "center",
  };

  const buttonStyle = {
    background: "#ff4da6",
    color: "white",
    border: "none",
    padding: "10px 16px",
    borderRadius: "15px",
    cursor: "pointer",
    fontWeight: "bold",
  };

  return (
    <div style={cardStyle}>
      <h2 style={{ color: "#d63384" }}>Painel de Controle</h2>
      <button style={buttonStyle} onClick={dispararMisseis}>
        ATIRAR
      </button>
    </div>
  );
}