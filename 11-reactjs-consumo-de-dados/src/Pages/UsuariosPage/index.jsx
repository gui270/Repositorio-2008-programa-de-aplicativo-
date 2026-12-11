import { useEffect, useState } from 'react'
import './style.css'
import api from '../../services/api'

export default function UsuariosPage() {
  const [usuarios, setUsuarios] = useState([])

  useEffect(() => {
    async function carregarDados() {
      try {
        const response = await api.get('/usuarios')
        setUsuarios(response.data)
      } catch (error) {
        console.log('Erro ao buscar dados dos usuarios', error)
      }
    }

    carregarDados()
  }, [])

  return (
    <div className="usuarios-page">
      <h1>Usuarios cadastrados</h1>
      <p>Consulte os usuarios cadastrados no sistema.</p>

      <ul className="lista-usuarios">
        {usuarios.map(usuario => (
          <li className="usuario-card" key={usuario.email}>
            <div>
              <p>{usuario.nome}</p>
              <p>{usuario.email}</p>
              <p>{usuario.telefone}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
