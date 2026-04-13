export default function PainelAlunos({ alunos }) {
  return (
    <ul>
      {alunos.map(a => (
        <li key={a.id}>{a.nome}</li>
      ))}
    </ul>
  )
}