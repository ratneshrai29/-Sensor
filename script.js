// Initialize the map
var map = L.map('map').setView([28.6139, 77.2090], 11);
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '© OpenStreetMap contributors'
}).addTo(map);

var marker;

// Location coordinates (Delhi example values)
const locations = {
  'current-location': [28.6139, 77.2090],
  'CENTRAL DELHI': [28.6512, 77.2315],
  'CHANDNI CHOWK': [28.6562, 77.2280],
  'CONNAUGHT PLACE': [28.6315, 77.2167],
  'DWARKA': [28.5662, 77.1031],
  'EAST DELHI': [28.6271, 77.2784],
  'HAUZ KHAS': [28.5494, 77.2001],
  'INDIA GATE': [28.6129, 77.2295],
  'JANAKPURI': [28.6219, 77.0852],
  'JANPATH': [28.6252, 77.2187],
  'KALKAJI': [28.5375, 77.2596],
  'KAROL BAGH': [28.6517, 77.1906],
  'LAJPAT NAGAR': [28.5676, 77.2430],
  'MAUJPUR': [28.6748, 77.2781],
  'NEW DELHI': [28.6139, 77.2090],
  'NORTH DELHI': [28.7041, 77.1025],
  'NORTH EAST DELHI': [28.7306, 77.2594],
  'NORTH WEST DELHI': [28.7184, 77.1201],
  'PALAM': [28.5800, 77.1265],
  'QUTUB MINAR': [28.5245, 77.1855],
  'RED FORT': [28.6562, 77.2410],
  'ROHINI': [28.7361, 77.0901],
  'SHAHDARA': [28.6752, 77.2913],
  'SOUTH DELHI': [28.5276, 77.2203],
  'SOUTH EAST DELHI': [28.5245, 77.1855],
  'SOUTH EX': [28.5676, 77.2430],
  'SOUTH WEST DELHI': [28.5662, 77.1031],
  'WEST DELHI': [28.6469, 77.0990]
};

document.getElementById('location').addEventListener('change', function (e) {
  const selectedLocation = e.target.value;

  if (selectedLocation === 'current-location') {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(function (position) {
        const currentCoords = [position.coords.latitude, position.coords.longitude];

        if (marker) map.removeLayer(marker);

        marker = L.marker(currentCoords).addTo(map);
        map.setView(currentCoords, 13);
      }, function (error) {
        console.error("Error getting current location: ", error);
        alert("Unable to retrieve your location.");
      });
    } else {
      alert("Geolocation is not supported by your browser.");
    }
  } else {
    const coords = locations[selectedLocation];
    if (coords) {
      if (marker) map.removeLayer(marker);
      marker = L.marker(coords).addTo(map);
      map.setView(coords, 13);
    }
  }
});

document.getElementById('aqi-form').addEventListener('submit', function (e) {
  e.preventDefault();
  updateAQIGrid();
  updateChart();
});

function getAQIColor(value) {
  if (value <= 50) return 'bg-green-500';
  if (value <= 100) return 'bg-yellow-500';
  if (value <= 150) return 'bg-orange-500';
  if (value <= 200) return 'bg-red-500';
  if (value <= 300) return 'bg-purple-500';
  return 'bg-red-900';
}

function getAQIDescription(value) {
  if (value <= 50) return 'Good';
  if (value <= 100) return 'Moderate';
  if (value <= 150) return 'Unhealthy for Sensitive Groups';
  if (value <= 200) return 'Unhealthy';
  if (value <= 300) return 'Very Unhealthy';
  return 'Hazardous';
}

function updateAQIGrid() {
  const grid = document.getElementById('aqi-grid');
  grid.innerHTML = '';
  Object.keys(locations).forEach(location => {
    const aqiValue = Math.floor(Math.random() * 500);
    const card = document.createElement('div');
    card.className = `aqi-card ${getAQIColor(aqiValue)} text-white`;
    card.innerHTML = `
      <h3 class="text-xl font-semibold mb-2">${location}</h3>
      <p class="text-4xl font-bold mb-2">${aqiValue}</p>
      <p>${getAQIDescription(aqiValue)}</p>
    `;
    grid.appendChild(card);
  });
}

// Chart.js
const ctx = document.getElementById('aqi-chart').getContext('2d');
const aqiChart = new Chart(ctx, {
  type: 'line',
  data: {
    labels: ['January', 'February', 'March', 'April', 'May', 'June', 'July'],
    datasets: [{
      label: 'Central Park',
      data: [65, 59, 80, 81, 56, 55, 40],
      borderColor: 'rgb(75, 192, 192)',
      tension: 0.1
    }, {
      label: 'Downtown',
      data: [28, 48, 40, 19, 86, 27, 90],
      borderColor: 'rgb(255, 99, 132)',
      tension: 0.1
    }, {
      label: 'Industrial Zone',
      data: [80, 95, 70, 85, 110, 100, 75],
      borderColor: 'rgb(255, 205, 86)',
      tension: 0.1
    }]
  },
  options: {
    responsive: true,
    plugins: {
      legend: { position: 'top' },
      title: { display: true, text: 'AQI Trends by Location' }
    },
    scales: {
      y: { beginAtZero: true, title: { display: true, text: 'AQI Value' } },
      x: { title: { display: true, text: 'Month' } }
    }
  }
});

function updateChart() {
  aqiChart.data.datasets.forEach(dataset => {
    dataset.data = dataset.data.map(() => Math.floor(Math.random() * 150));
  });
  aqiChart.update();
}

// First load
updateAQIGrid();
