function StatsCard({ title, value, change, icon, color }) {
  try {
    const colorClasses = {
      blue: 'bg-blue-100 text-blue-700',
      green: 'bg-cyan-100 text-cyan-700',
      purple: 'bg-sky-100 text-sky-700',
      orange: 'bg-indigo-100 text-indigo-700'
    };

    return (
      <div className="bg-white p-6 rounded-xl border-2 border-[var(--border-color)] hover:shadow-xl hover:border-[var(--primary-light)] transition-all" data-name="stats-card" data-file="components/StatsCard.js">
        <div className="flex items-center justify-between mb-4">
          <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${colorClasses[color]}`}>
            <div className={`icon-${icon} text-xl`}></div>
          </div>
          <span className={`text-sm font-semibold ${change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
            {change}
          </span>
        </div>
        <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-1">{value}</h3>
        <p className="text-sm text-[var(--text-secondary)]">{title}</p>
      </div>
    );
  } catch (error) {
    console.error('StatsCard component error:', error);
    return null;
  }
}