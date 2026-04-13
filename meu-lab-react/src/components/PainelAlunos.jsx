export default function PainelAlunos() {
  const alunos = [
    { id: 1, nome: "Felipe" },
    { id: 2, nome: "Ana" }
  ]

  return (
    <ul>
      {alunos.map(a => (
        <li key={a.id}>{a.nome}</li>
      ))}
    </ul>
  )
}