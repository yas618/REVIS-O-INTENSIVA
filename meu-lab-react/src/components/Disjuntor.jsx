import { useState } from "react"

export default function Disjuntor() {
  const [ligado, setLigado] = useState(false)

  const alternar = () => {
    setLigado(!ligado)
  }

  return (
    <div style={{ textAlign: "center" }}>
      <h2 style={{ color: ligado ? "green" : "red" }}>
        {ligado ? "Sistema Ligado ⚡" : "Sistema Desligado 🔌"}
      </h2>

      <button
        onClick={alternar}
        style={{
          background: ligado ? "#28a745" : "#dc3545",
          color: "white",
          border: "none",
          padding: "10px 20px",
          borderRadius: "10px",
          cursor: "pointer"
        }}
      >
        {ligado ? "Desligar" : "Ligar"}
      </button>
    </div>
  )
}