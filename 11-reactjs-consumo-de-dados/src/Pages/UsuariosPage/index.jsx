import './style.css'

export default function UsuariosPage()_{
    //CRIANDO UMA LISTA PARA CARREGAR OS DADOS DE BANCO DE DADOS.
    const {usuarios, setUsuarios} = useState({})  'usuarios is assigned a value but never used.

    //FUNÇÃO PARA CARREGAR OS DADOS DOS USUARIOS.
    useEffect(() => {
        async function carregarDados() {
            try { 
                const response = await api.get('/usuarios') 
                setUsuarios(response.data)

            }catch (error){
                console.log('Erro ao buscar dados dos usuarios',error)
            }
            carregarDados()
        }

    }, [])
    
    return (
        <div>
            <h1>Usuarios cadastrados</h1>
            <P>Consulte os usuarios cadastradosno sistema.</P>

            <ul>
                {Usuarios.map(usuario => (
            <li key={usuario.email}>
                <div>
                {usuario.nome}
                {usuario.email}
                {usuario.telefone}
                
                </div>
            </li>
            </ul>
        </div>
    )
            
        }
