# Sistema de Gestión con Control de Roles

Sistema web de gestión empresarial con autenticación y control de acceso basado en roles.

## Características

- **Sistema de Login**: Autenticación segura con validación de credenciales
- **Control de Roles**: Tres niveles de acceso (Superusuario, Administrador, Usuario)
- **Dashboard Interactivo**: Panel principal con estadísticas, gráficos y calendario
- **Base de Datos**: Integración con Trickle Database para almacenamiento persistente

## Roles de Usuario

### Superusuario (superuser)
- Acceso completo al sistema
- Usuarios de prueba:
  - super1@system.com / super123
  - super2@system.com / super456

### Administrador (admin)
- Gestión de usuarios y configuración
- Usuarios de prueba:
  - admin1@system.com / admin123
  - admin2@system.com / admin456

### Usuario (user)
- Acceso básico al sistema
- Usuarios de prueba:
  - user1@system.com / user123
  - user2@system.com / user456

## Estructura del Proyecto

- `index.html` - Página de login
- `dashboard.html` - Panel principal
- `components/` - Componentes reutilizables
- `utils/` - Utilidades y funciones auxiliares

## Componentes Principales

1. **Topbar**: Barra superior con información del usuario y notificaciones
2. **Sidebar**: Menú lateral con navegación desplegable
3. **StatsCard**: Tarjetas de estadísticas
4. **Chart**: Gráfico de ventas con Chart.js
5. **Calendar**: Calendario mensual interactivo

## Diseño

- **Esquema de Colores**: Tonos profesionales de azul
- **Tema Principal**: Azul (#2563eb) con acentos en cyan (#0ea5e9)
- **Estilo**: Moderno, limpio y profesional con gradientes sutiles

## Solución de Problemas

### Error al Iniciar Sesión
1. Abre `test-connection.html` en tu navegador
2. Verifica que la conexión a la base de datos funcione
3. Revisa la consola del navegador (F12) para ver mensajes detallados
4. Asegúrate de usar las credenciales correctas

### Depuración
- La consola del navegador muestra logs detallados de autenticación
- Usa `test-connection.html` para verificar usuarios en la base de datos

## Versión

v1.1.0 - 2025
