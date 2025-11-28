function Topbar({ user, onMenuClick }) {
  try {
    const [showNotifications, setShowNotifications] = React.useState(false);

    return (
      <header className="bg-gradient-to-r from-white to-[var(--bg-light)] border-b-2 border-[var(--primary-color)] sticky top-0 z-40 shadow-sm" data-name="topbar" data-file="components/Topbar.js">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center">
            <button onClick={onMenuClick} className="mr-4 p-2 hover:bg-[var(--secondary-color)] rounded-lg transition-colors">
              <div className="icon-menu text-xl text-[var(--primary-color)]"></div>
            </button>
            <h2 className="text-xl font-bold text-[var(--text-primary)]">Sistema de Gestión</h2>
          </div>

          <div className="flex items-center space-x-4">
            <img src={user.objectData.Photo} alt={user.objectData.Name} className="w-10 h-10 rounded-full object-cover" />
            <div className="hidden md:block">
              <p className="text-sm font-medium text-[var(--text-primary)]">{user.objectData.Name}</p>
              <p className="text-xs text-[var(--text-secondary)]">{user.objectData.Email}</p>
            </div>
            
            <div className="relative">
              <button onClick={() => setShowNotifications(!showNotifications)} className="p-2 hover:bg-gray-100 rounded-lg transition-colors relative">
                <div className="icon-bell text-xl text-[var(--text-primary)]"></div>
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              
              {showNotifications && (
                <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-lg border border-[var(--border-color)] p-4">
                  <h3 className="font-semibold mb-3">Notificaciones</h3>
                  <div className="space-y-3">
                    <div className="p-3 bg-blue-50 rounded-lg">
                      <p className="text-sm font-medium">Nueva actualización disponible</p>
                      <p className="text-xs text-gray-600 mt-1">Hace 5 minutos</p>
                    </div>
                    <div className="p-3 bg-green-50 rounded-lg">
                      <p className="text-sm font-medium">Tarea completada exitosamente</p>
                      <p className="text-xs text-gray-600 mt-1">Hace 1 hora</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>
    );
  } catch (error) {
    console.error('Topbar component error:', error);
    return null;
  }
}