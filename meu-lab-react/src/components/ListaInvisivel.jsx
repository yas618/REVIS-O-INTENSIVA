export default function ListaInvisivel() {
  const compras = ["Ovo", "Leite", "Pão"];

  const cardStyle = {
    background: "#fff",
    borderRadius: "20px",
    padding: "20px",
    margin: "15px auto",
    maxWidth: "400px",
    boxShadow: "0 10px 30px rgba(214, 51, 132, 0.15)",
  };

  return (
    <div style={cardStyle}>
      <h2 style={{ color: "#d63384" }}>Lista de Compras</h2>
      <ul>
        {compras.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    </div>
  );
}