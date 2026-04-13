import { useState } from "react"

export default function ContadorTravado() {
  const [c, setC] = useState(0)

  return (
    <div>
      <h3>{c}</h3>
      <button onClick={() => setC(v => v + 1)}>
        Aumentar 💖
      </button>
    </div>
  )
}