import { NavLink } from 'react-router-dom'
import './styles.css'

export default function Cabecalho() {
  return (
    <header className="cabecalho">
      <div className="cabecalho-conteudo">
        <NavLink className="marca" to="/" aria-label="Página inicial">
          <span className="marca-senai">SENAI</span>
          <span className="marca-separador" />
          <span className="marca-sistema">Gestão de Clientes</span>
        </NavLink>

        <nav className="navegacao" aria-label="Navegação principal">
          <NavLink to="/" end>Início</NavLink>
          <NavLink to="/cadastrar">Cadastrar</NavLink>
          <NavLink to="/clientes">Usuários</NavLink>
        </nav>
      </div>
    </header>
  )
}