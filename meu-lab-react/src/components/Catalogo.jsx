export default function Catalogo({ produtos }) {
  const cardStyle = {
    background: "#fff",
    borderRadius: "20px",
    padding: "15px",
    margin: "15px auto",
    maxWidth: "400px",
    boxShadow: "0 10px 30px rgba(214, 51, 132, 0.15)",
  };

  const ulStyle = {
    listStyle: "none",
    padding: 0,
  };

  const liStyle = {
    background: "#ffe4f1",
    margin: "8px 0",
    padding: "10px",
    borderRadius: "12px",
    color: "#d63384",
    fontWeight: "bold",
  };

  return (
    <div style={cardStyle}>
      <h2 style={{ color: "#d63384", textAlign: "center" }}>Catálogo de Produtos</h2>
      <ul style={ulStyle}>
        {produtos.map((item) => (
          <li key={item.id} style={liStyle}>
            {item.nome}
          </li>
        ))}
      </ul>
    </div>
  );
}