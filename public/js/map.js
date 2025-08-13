const listingData = JSON.parse(document.getElementById('listingData').textContent);

if (
    listingData.geometry &&
    Array.isArray(listingData.geometry.coordinates) &&
    listingData.geometry.coordinates.length === 2
) {
    const [lon, lat] = listingData.geometry.coordinates.map(Number);

    var map = L.map('map').setView([lat, lon], 13);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '© OpenStreetMap contributors'
    }).addTo(map);

    // Marker with popup including image
    L.marker([lat, lon])
        .addTo(map)
        .bindPopup(`
            <div style="text-align:center;">
                <b>${listingData.title}</b><br>
                ${listingData.location}<br>
                <img src="${listingData.image.url}" alt="${listingData.title}" 
                     style="width:100px;height:auto;margin-top:5px;border-radius:8px;" />
            </div>
        `);
} else {
    document.getElementById('map').innerHTML =
        '<p style="text-align:center;color:red;">Location not available</p>';
}
