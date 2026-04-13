import { useState } from "react"

export default function DepositoDuplo() {
  const [dinheiro, setDinheiro] = useState(0)

  const transferir = () => {
    setDinheiro(v => v + 100)
    setDinheiro(v => v + 100)
  }

  return (
    <button onClick={transferir}>
      {dinheiro}
    </button>
  )
}