class PlantMonitoringDashboard {
    constructor() {
        this.gauges = {};
        this.historicalChart = null;
        this.init();
    }

    init() {
        this.createGauges();
        this.createHistoricalChart();
        this.setupEventListeners();
        this.startRealTimeUpdates();
    }

    createGauges() {
        this.gauges.temperature = new Chart(document.getElementById('tempGauge'), {
            type: 'doughnut',
            data: {
                datasets: [{
                    data: [25, 25],
                    backgroundColor: ['#dc3545', '#e9ecef'],
                    borderWidth: 0,
                    cutout: '70%'
                }]
            },
            options: {
                rotation: -90,
                circumference: 180,
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: { display: false },
                    tooltip: { enabled: false }
                }
            }
        });

        this.gauges.humidity = new Chart(document.getElementById('humidityGauge'), {
            type: 'doughnut',
            data: {
                datasets: [{
                    data: [50, 50],
                    backgroundColor: ['#007bff', '#e9ecef'],
                    borderWidth: 0,
                    cutout: '70%'
                }]
            },
            options: {
                rotation: -90,
                circumference: 180,
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: { display: false },
                    tooltip: { enabled: false }
                }
            }
        });

        this.gauges.soilMoisture = new Chart(document.getElementById('soilGauge'), {
            type: 'doughnut',
            data: {
                datasets: [{
                    data: [50, 50],
                    backgroundColor: ['#28a745', '#e9ecef'],
                    borderWidth: 0,
                    cutout: '70%'
                }]
            },
            options: {
                rotation: -90,
                circumference: 180,
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: { display: false },
                    tooltip: { enabled: false }
                }
            }
        });

        this.gauges.lightIntensity = new Chart(document.getElementById('lightGauge'), {
            type: 'doughnut',
            data: {
                datasets: [{
                    data: [50, 50],
                    backgroundColor: ['#ffc107', '#e9ecef'],
                    borderWidth: 0,
                    cutout: '70%'
                }]
            },
            options: {
                rotation: -90,
                circumference: 180,
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: { display: false },
                    tooltip: { enabled: false }
                }
            }
        });
    }

    createHistoricalChart() {
        const ctx = document.getElementById('historicalChart').getContext('2d');
        this.historicalChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: [],
                datasets: [
                    {
                        label: 'Temperature (°C)',
                        data: [],
                        borderColor: '#dc3545',
                        backgroundColor: 'rgba(220, 53, 69, 0.1)',
                        tension: 0.4,
                        yAxisID: 'y'
                    },
                    {
                        label: 'Humidity (%)',
                        data: [],
                        borderColor: '#007bff',
                        backgroundColor: 'rgba(0, 123, 255, 0.1)',
                        tension: 0.4,
                        yAxisID: 'y1'
                    },
                    {
                        label: 'Soil Moisture (%)',
                        data: [],
                        borderColor: '#28a745',
                        backgroundColor: 'rgba(40, 167, 69, 0.1)',
                        tension: 0.4,
                        yAxisID: 'y1'
                    },
                    {
                        label: 'Light Intensity (%)',
                        data: [],
                        borderColor: '#ffc107',
                        backgroundColor: 'rgba(255, 193, 7, 0.1)',
                        tension: 0.4,
                        yAxisID: 'y1'
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                interaction: {
                    mode: 'index',
                    intersect: false,
                },
                scales: {
                    x: {
                        display: true,
                        title: {
                            display: true,
                            text: 'Time'
                        }
                    },
                    y: {
                        type: 'linear',
                        display: true,
                        position: 'left',
                        title: {
                            display: true,
                            text: 'Temperature (°C)'
                        },
                        min: 0,
                        max: 50
                    },
                    y1: {
                        type: 'linear',
                        display: true,
                        position: 'right',
                        title: {
                            display: true,
                            text: 'Percentage (%)'
                        },
                        min: 0,
                        max: 100,
                        grid: {
                            drawOnChartArea: false,
                        },
                    }
                },
                plugins: {
                    legend: {
                        position: 'top'
                    },
                    title: {
                        display: true,
                        text: 'Plant Monitoring Data Over Time'
                    }
                }
            }
        });
    }

    setupEventListeners() {
        document.getElementById('timeRange').addEventListener('change', (e) => {
            this.loadHistoricalData(e.target.value);
        });
    }

    startRealTimeUpdates() {
        this.updateRealTimeData();
        this.loadHistoricalData(24);
        
        setInterval(() => {
            this.updateRealTimeData();
        }, 30000);

        setInterval(() => {
            const selectedRange = document.getElementById('timeRange').value;
            if (selectedRange !== 'all') {
                this.loadHistoricalData(selectedRange);
            }
        }, 300000);
    }

    async updateRealTimeData() {
        try {
            const response = await fetch('get_realtime_data.php');
            const data = await response.json();

            if (data.error) {
                console.error('Error:', data.error);
                this.showErrorMessage('No data available');
                return;
            }

            this.updateGauge('temperature', data.temperature, 50);
            this.updateGauge('humidity', data.humidity, 100);
            this.updateGauge('soilMoisture', data.soil_moisture, 100);
            this.updateGauge('lightIntensity', data.light_intensity, 100);

            document.getElementById('tempValue').textContent = `${data.temperature}°C`;
            document.getElementById('humidityValue').textContent = `${data.humidity}%`;
            document.getElementById('soilValue').textContent = `${data.soil_moisture}%`;
            document.getElementById('lightValue').textContent = `${data.light_intensity}%`;

            const lastUpdate = new Date(data.timestamp).toLocaleString();
            document.getElementById('lastUpdate').textContent = lastUpdate;

            this.updateStatusIndicators(data);

        } catch (error) {
            console.error('Error fetching real-time data:', error);
            this.showErrorMessage('Connection error');
        }
    }

    updateGauge(gaugeName, value, maxValue) {
        const gauge = this.gauges[gaugeName];
        if (gauge) {
            const clampedValue = Math.max(0, Math.min(value, maxValue));
            const percentage = (clampedValue / maxValue) * 100;
            
            gauge.data.datasets[0].data = [percentage, 100 - percentage];
            
            const color = this.getGaugeColor(gaugeName, value);
            gauge.data.datasets[0].backgroundColor = [color, '#e9ecef'];
            
            gauge.update('none');
        }
    }

    getGaugeColor(gaugeName, value) {
        switch(gaugeName) {
            case 'temperature':
                if (value < 15) return '#007bff';
                if (value > 35) return '#dc3545';
                return '#28a745';
                
            case 'humidity':
                if (value < 30 || value > 80) return '#dc3545';
                if (value < 40 || value > 70) return '#ffc107';
                return '#28a745';
                
            case 'soilMoisture':
                if (value < 20) return '#dc3545';
                if (value < 40) return '#ffc107';
                return '#28a745';
                
            case 'lightIntensity':
                if (value < 30) return '#6c757d';
                if (value > 80) return '#ffc107';
                return '#28a745';
                
            default:
                return '#007bff';
        }
    }

    updateStatusIndicators(data) {
        const cards = document.querySelectorAll('.gauge-card');
        
        cards.forEach(card => {
            card.classList.remove('status-good', 'status-warning', 'status-danger');
            
            const title = card.querySelector('h3').textContent;
            let status = 'good';
            
            switch(title) {
                case 'Temperature':
                    if (data.temperature < 15 || data.temperature > 35) status = 'danger';
                    else if (data.temperature < 18 || data.temperature > 30) status = 'warning';
                    break;
                    
                case 'Humidity':
                    if (data.humidity < 30 || data.humidity > 80) status = 'danger';
                    else if (data.humidity < 40 || data.humidity > 70) status = 'warning';
                    break;
                    
                case 'Soil Moisture':
                    if (data.soil_moisture < 20) status = 'danger';
                    else if (data.soil_moisture < 40) status = 'warning';
                    break;
                    
                case 'Light Intensity':
                    if (data.light_intensity < 30) status = 'warning';
                    break;
            }
            
            card.classList.add(`status-${status}`);
        });
    }

    async loadHistoricalData(timeRange) {
        try {
            document.getElementById('dataPointsCount').textContent = 'Loading...';
            
            const response = await fetch(`get_historical_data.php?hours=${timeRange}`);
            const result = await response.json();

            if (result.error) {
                console.error('Error:', result.error);
                return;
            }

            const data = result.data || result;
            
            if (!data || data.length === 0) {
                console.log('No historical data available');
                document.getElementById('dataPointsCount').textContent = 'No data available';
                return;
            }

            const timeRangeText = timeRange === 'all' ? 'All Time' : 
                                timeRange === '1' ? 'Last Hour' :
                                timeRange === '24' ? 'Last 24 Hours' :
                                timeRange === '168' ? 'Last 7 Days' :
                                timeRange === '720' ? 'Last 30 Days' :
                                `Last ${timeRange} Hours`;
            
            document.getElementById('dataPointsCount').textContent = 
                `${data.length} data points (${timeRangeText})`;

            let sampledData = data;
            if (data.length > 1000) {
                const sampleRate = Math.ceil(data.length / 1000);
                sampledData = data.filter((item, index) => index % sampleRate === 0);
                console.log(`Sampling data: ${data.length} points reduced to ${sampledData.length} points`);
            }

            const labels = sampledData.map(item => {
                const date = new Date(item.timestamp);
                if (timeRange === 'all' || parseInt(timeRange) > 168) {
                    return date.toLocaleDateString();
                } else if (parseInt(timeRange) > 24) {
                    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
                } else {
                    return date.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
                }
            });
            
            this.historicalChart.data.labels = labels;
            this.historicalChart.data.datasets[0].data = sampledData.map(item => parseFloat(item.temperature));
            this.historicalChart.data.datasets[1].data = sampledData.map(item => parseInt(item.humidity));
            this.historicalChart.data.datasets[2].data = sampledData.map(item => parseInt(item.soil_moisture));
            this.historicalChart.data.datasets[3].data = sampledData.map(item => parseInt(item.light_intensity));
            
            this.historicalChart.options.plugins.title.text = `Plant Monitoring Data - ${timeRangeText}`;
            
            this.historicalChart.update();

        } catch (error) {
            console.error('Error fetching historical data:', error);
            document.getElementById('dataPointsCount').textContent = 'Error loading data';
        }
    }

    showErrorMessage(message) {
        document.getElementById('tempValue').textContent = '--°C';
        document.getElementById('humidityValue').textContent = '--%';
        document.getElementById('soilValue').textContent = '--%';
        document.getElementById('lightValue').textContent = '--%';
        document.getElementById('lastUpdate').textContent = `Error: ${message}`;
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new PlantMonitoringDashboard();
});
