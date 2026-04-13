import CartaoUsuario from "./components/CartaoUsuario"
import ContadorTravado from "./components/ContadorTravado"
import ListaInvisivel from "./components/ListaInvisivel"
import PainelAlunos from "./components/PainelAlunos"
import AlertaPerigoso from "./components/AlertaPerigoso"
import BuscaSegura from "./components/BuscaSegura"
import Mural from "./components/Mural"
import PuxadorInfinito from "./components/PuxadorInfinito"
import CaixaVermelha from "./components/CaixaVermelha"
import Catalogo from "./components/Catalogo"
import PainelVip from "./components/PainelVip"
import DepositoDuplo from "./components/DepositoDuplo"
import AtualizaOcupacao from "./components/AtualizaOcupacao"
import Disjuntor from "./components/Disjuntor"

export default function App() {
  const pageStyle = {
    fontFamily: "Arial, sans-serif",
    background: "linear-gradient(135deg,#ffe4f1,#ffd6ec)",
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "10px",
    padding: "20px"
  }

  const cardStyle = {
    background: "#fff",
    padding: "20px",
    width: "100%",
    maxWidth: "420px",
    borderRadius: "20px",
    boxShadow: "0 10px 30px rgba(214,51,132,0.15)",
    textAlign: "center"
  }

  return (
    <div style={pageStyle}>
      <h1 style={{ textAlign: "center", color: "#d63384" }}>
        💻 Sistema Yasmin Porto
      </h1>

      <div style={cardStyle}>
        <CartaoUsuario nomePerfil="Yasmin Porto" idade={17} />
      </div>

      <div style={cardStyle}>
        <ContadorTravado />
      </div>

      <div style={cardStyle}>
        <ListaInvisivel />
      </div>

      <div style={cardStyle}>
        <PainelAlunos alunos={[
          { id: 1, nome: "Luna" },
          { id: 2, nome: "Sofia" }
        ]} />
      </div>

      <div style={cardStyle}>
        <AlertaPerigoso />
      </div>

      <div style={cardStyle}>
        <BuscaSegura />
      </div>

      <div style={cardStyle}>
        <Mural />
      </div>

      <div style={cardStyle}>
        <PuxadorInfinito />
      </div>

      <div style={cardStyle}>
        <Catalogo produtos={[
          { id: 1, nome: "Bolsa" },
          { id: 2, nome: "Vestido" },
          { id: 3, nome: "Brincos" }
        ]} />
      </div>

      <div style={cardStyle}>
        <PainelVip isVip={true} />
      </div>

      <div style={cardStyle}>
        <DepositoDuplo />
      </div>

      <div style={cardStyle}>
        <AtualizaOcupacao />
      </div>

      <div style={cardStyle}>
        <Disjuntor />
      </div>

      <div style={cardStyle}>
        <CaixaVermelha />
      </div>
    </div>
  )
}