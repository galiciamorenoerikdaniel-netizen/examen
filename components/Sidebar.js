function Sidebar({ isOpen, userRole }) {
  try {
    const [expandedMenus, setExpandedMenus] = React.useState({});

    const toggleMenu = (menuId) => {
      setExpandedMenus(prev => ({
        ...prev,
        [menuId]: !prev[menuId]
      }));
    };

    const menuItems = [
      { id: 'dashboard', icon: 'layout-dashboard', label: 'Dashboard', link: 'dashboard.html' },
      { 
        id: 'users', 
        icon: 'users', 
        label: 'Usuarios',
        submenu: [
          { label: 'Lista de Usuarios', link: '#' },
          { label: 'Roles y Permisos', link: '#' },
          { label: 'Nuevo Usuario', link: '#' }
        ]
      },
      {
        id: 'reports',
        icon: 'file-text',
        label: 'Reportes',
        submenu: [
          { label: 'Reportes de Ventas', link: '#' },
          { label: 'Reportes de Usuarios', link: '#' },
          { label: 'Análisis', link: '#' }
        ]
      },
      { id: 'settings', icon: 'settings', label: 'Configuración', link: '#' },
      { id: 'logout', icon: 'log-out', label: 'Cerrar Sesión', link: '#', onClick: () => { logout(); window.location.href = 'index.html'; } }
    ];

    return (
      <aside className={`fixed left-0 top-[73px] h-[calc(100vh-73px)] bg-gradient-to-b from-white to-[var(--bg-light)] border-r-2 border-[var(--border-color)] transition-transform duration-300 shadow-lg ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}
             style={{ width: 'var(--sidebar-width)' }}
             data-name="sidebar" 
             data-file="components/Sidebar.js">
        <div className="p-4 overflow-y-auto h-full">
          <div className="mb-4 p-4 bg-gradient-to-br from-[var(--primary-color)] to-[var(--accent-color)] rounded-xl shadow-md">
            <p className="text-xs text-blue-100 uppercase tracking-wide font-semibold">Rol de Usuario</p>
            <p className="text-base font-bold text-white capitalize">{userRole}</p>
          </div>

          <nav className="space-y-2">
            {menuItems.map(item => (
              <div key={item.id}>
                {item.submenu ? (
                  <div>
                    <button onClick={() => toggleMenu(item.id)} className="w-full flex items-center justify-between p-3 hover:bg-[var(--secondary-color)] rounded-lg transition-colors">
                      <div className="flex items-center">
                        <div className={`icon-${item.icon} text-lg text-[var(--primary-color)] mr-3`}></div>
                        <span className="text-sm font-medium">{item.label}</span>
                      </div>
                      <div className={`icon-chevron-down text-sm transition-transform ${expandedMenus[item.id] ? 'rotate-180' : ''}`}></div>
                    </button>
                    {expandedMenus[item.id] && (
                      <div className="ml-9 mt-1 space-y-1">
                        {item.submenu.map((subItem, idx) => (
                          <a key={idx} href={subItem.link} className="block p-2 text-sm text-[var(--text-secondary)] hover:text-[var(--primary-color)] hover:bg-[var(--secondary-color)] rounded transition-colors">
                            {subItem.label}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <a href={item.link} onClick={item.onClick} className="flex items-center p-3 hover:bg-[var(--secondary-color)] rounded-lg transition-colors">
                    <div className={`icon-${item.icon} text-lg text-[var(--primary-color)] mr-3`}></div>
                    <span className="text-sm font-medium">{item.label}</span>
                  </a>
                )}
              </div>
            ))}
          </nav>
        </div>
      </aside>
    );
  } catch (error) {
    console.error('Sidebar component error:', error);
    return null;
  }
}