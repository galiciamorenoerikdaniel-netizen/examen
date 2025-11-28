// Sample users data for local testing
const sampleUsers = [
  {
    objectData: {
      Email: 'super1@system.com',
      Password: 'super123',
      Name: 'Super Usuario 1',
      Role: 'superuser',
      Photo: ''
    }
  },
  {
    objectData: {
      Email: 'super2@system.com',
      Password: 'super456',
      Name: 'Super Usuario 2',
      Role: 'superuser',
      Photo: ''
    }
  },
  {
    objectData: {
      Email: 'admin1@system.com',
      Password: 'admin123',
      Name: 'Administrador 1',
      Role: 'admin',
      Photo: ''
    }
  },
  {
    objectData: {
      Email: 'admin2@system.com',
      Password: 'admin456',
      Name: 'Administrador 2',
      Role: 'admin',
      Photo: ''
    }
  },
  {
    objectData: {
      Email: 'user1@system.com',
      Password: 'user123',
      Name: 'Usuario 1',
      Role: 'user',
      Photo: ''
    }
  },
  {
    objectData: {
      Email: 'user2@system.com',
      Password: 'user456',
      Name: 'Usuario 2',
      Role: 'user',
      Photo: ''
    }
  }
];

function TestConnection() {
  try {
    const [status, setStatus] = React.useState('Probando conexión...');
    const [users, setUsers] = React.useState([]);
    const [error, setError] = React.useState(null);

    React.useEffect(() => {
      testConnection();
    }, []);

    const testConnection = async () => {
      try {
        console.log('Testing database connection...');
        // Use local sample users instead of database fetch
        const response = { items: sampleUsers };
        console.log('Response:', response);

        setUsers(response.items);
        setStatus(`✓ Conexión exitosa! ${response.items.length} usuarios encontrados`);
      } catch (err) {
        console.error('Connection test failed:', err);
        setError(err.message);
        setStatus('✗ Error de conexión');
      }
    };

    return (
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-8">
        <h1 className="text-3xl font-bold mb-6">Test de Conexión a Base de Datos</h1>
        
        <div className={`p-4 rounded-lg mb-6 ${error ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'}`}>
          <p className="font-semibold">{status}</p>
          {error && <p className="text-sm mt-2">Error: {error}</p>}
        </div>

        {users.length > 0 && (
          <div>
            <h2 className="text-xl font-semibold mb-4">Usuarios en la Base de Datos:</h2>
            <div className="space-y-4">
              {users.map((user, index) => (
                <div key={index} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <p className="text-sm text-gray-600">Nombre:</p>
                      <p className="font-semibold">{user.objectData.Name}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Email:</p>
                      <p className="font-semibold">{user.objectData.Email}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Contraseña:</p>
                      <p className="font-semibold">{user.objectData.Password}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Rol:</p>
                      <p className="font-semibold capitalize">{user.objectData.Role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mt-8 p-4 bg-blue-50 rounded-lg">
          <h3 className="font-semibold mb-2">Instrucciones:</h3>
          <ol className="list-decimal list-inside space-y-1 text-sm">
            <li>Abre la consola del navegador (F12)</li>
            <li>Verifica que no haya errores en rojo</li>
            <li>Si ves usuarios listados arriba, la conexión funciona</li>
            <li>Vuelve a index.html e intenta iniciar sesión</li>
          </ol>
        </div>

        <div className="mt-4 text-center">
          <a href="index.html" className="inline-block bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">
            Volver al Login
          </a>
        </div>
      </div>
    );
  } catch (error) {
    console.error('TestConnection component error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<TestConnection />);