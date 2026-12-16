import './styles.css'

export default function Cabecalho() {
  return (
    <header className="cabecalho">
      <h1>Meu Site</h1>
      <nav>
        <ul>
          <li><a href="/">Início</a></li>
          <li><a href="/sobre">Sobre</a></li>
          <li><a href="/contato">Contato</a></li>
        </ul>
      </nav>
    </header>
  )
}