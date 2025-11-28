function Alert({ type, message, onClose }) {
  try {
    const colors = {
      success: 'bg-green-50 text-green-800 border-green-200',
      error: 'bg-red-50 text-red-800 border-red-200',
      warning: 'bg-yellow-50 text-yellow-800 border-yellow-200',
      info: 'bg-blue-50 text-blue-800 border-blue-200'
    };

    const icons = {
      success: 'check-circle',
      error: 'alert-circle',
      warning: 'alert-triangle',
      info: 'info'
    };

    return (
      <div className={`p-4 rounded-lg border mb-4 flex items-center justify-between ${colors[type]}`} data-name="alert" data-file="components/Alert.js">
        <div className="flex items-center">
          <div className={`icon-${icons[type]} text-xl mr-3`}></div>
          <span className="font-medium">{message}</span>
        </div>
        {onClose && (
          <button onClick={onClose} className="ml-4">
            <div className="icon-x text-lg"></div>
          </button>
        )}
      </div>
    );
  } catch (error) {
    console.error('Alert component error:', error);
    return null;
  }
}