import { useState } from "react"

export default function AtualizaOcupacao() {
  const [ocupacao, setOcupacao] = useState("Desocupado")

  return (
    <div>
      <p style={{ color: "#d63384", fontWeight: "bold" }}>
        Ocupação atual: {ocupacao}
      </p>
      <button
        style={{
          background: "#ff4da6",
          color: "white",
          border: "none",
          borderRadius: "12px",
          padding: "8px 15px",
          marginTop: "8px",
          cursor: "pointer"
        }}
        onClick={() => setOcupacao("Ocupado")}
      >
        Atualizar Ocupação
      </button>
    </div>
  )
}