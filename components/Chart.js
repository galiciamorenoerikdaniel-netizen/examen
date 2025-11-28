function Chart() {
  try {
    const chartRef = React.useRef(null);

    React.useEffect(() => {
      if (chartRef.current) {
        const ctx = chartRef.current.getContext('2d');
        
        new ChartJS(ctx, {
          type: 'line',
          data: {
            labels: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul'],
            datasets: [{
              label: 'Ventas 2025',
              data: [12, 19, 15, 25, 22, 30, 28],
              borderColor: '#3b82f6',
              backgroundColor: 'rgba(59, 130, 246, 0.1)',
              tension: 0.4,
              fill: true
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: {
                display: false
              }
            },
            scales: {
              y: {
                beginAtZero: true
              }
            }
          }
        });
      }
    }, []);

    return (
      <div className="bg-white p-6 rounded-xl border-2 border-[var(--border-color)] shadow-md" data-name="chart" data-file="components/Chart.js">
        <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-4">Estadísticas de Ventas</h3>
        <div style={{ height: '300px' }}>
          <canvas ref={chartRef}></canvas>
        </div>
      </div>
    );
  } catch (error) {
    console.error('Chart component error:', error);
    return null;
  }
}