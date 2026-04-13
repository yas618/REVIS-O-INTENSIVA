export default function CartaoUsuario({ nomePerfil, idade }) {
  return (
    <div>
      <h2 style={{ color: "#d63384" }}>{nomePerfil}</h2>
      <p>{idade} anos</p>
    </div>
  )
}