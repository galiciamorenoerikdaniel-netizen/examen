class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Algo salió mal</h1>
            <button onClick={() => window.location.reload()} className="bg-blue-600 text-white px-4 py-2 rounded-lg">
              Recargar Página
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function DashboardApp() {
  try {
    const [user, setUser] = React.useState(null);
    const [sidebarOpen, setSidebarOpen] = React.useState(true);

    React.useEffect(() => {
      const currentUser = getCurrentUser();
      if (!currentUser) {
        window.location.href = 'index.html';
        return;
      }
      setUser(currentUser);
    }, []);

    if (!user) {
      return (
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-lg">Cargando...</div>
        </div>
      );
    }

    const stats = [
      { title: 'Usuarios Totales', value: '2,543', change: '+12%', icon: 'users', color: 'blue' },
      { title: 'Ventas del Mes', value: '$48,574', change: '+18%', icon: 'trending-up', color: 'green' },
      { title: 'Proyectos Activos', value: '127', change: '+5%', icon: 'briefcase', color: 'purple' },
      { title: 'Tareas Pendientes', value: '34', change: '-8%', icon: 'clipboard-list', color: 'orange' }
    ];

    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50" data-name="dashboard-app" data-file="dashboard-app.js">
        <Topbar user={user} onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
        
        <div className="flex">
          <Sidebar isOpen={sidebarOpen} userRole={user.objectData.Role} />
          
          <main className={`flex-1 p-8 transition-all duration-300 ${sidebarOpen ? 'ml-[var(--sidebar-width)]' : 'ml-0'}`}>
            <div className="max-w-7xl mx-auto">
              <h1 className="text-3xl font-bold text-[var(--text-primary)] mb-8">Dashboard</h1>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {stats.map((stat, index) => (
                  <StatsCard key={index} {...stat} />
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Chart />
                <Calendar />
              </div>
            </div>
          </main>
        </div>
      </div>
    );
  } catch (error) {
    console.error('DashboardApp component error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <DashboardApp />
  </ErrorBoundary>
);