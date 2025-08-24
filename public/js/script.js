const socket = io();

if (navigator.geolocation) {
  navigator.geolocation.watchPosition(
    (position) => {
      const { latitude, longitude } = position.coords;
      socket.emit("send-location", { latitude, longitude });
    },
    (error) => {
      console.log(`Geolocation error: ${socket.id}, ${error}`);
    },
    {
      enableHighAccuracy: true,
      maximumAge: 0,
      timeout: 5000,
    }
  );
}

//Leaflet - for map management
const map = L.map("map").setView([0, 0], 16);
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: "Amul Sharma",
}).addTo(map);

//socket event listeners
const markers = {};
socket.on("receive-location", (locationData) => {
  const { latitude, longitude, id } = locationData;
  if (id === socket.id) {
    map.setView([latitude, longitude]);
  }

  if (markers[id]) {
    markers[id].setLatLng([latitude, longitude]);
  } else {
    markers[id] = L.marker([latitude, longitude]).addTo(map);
  }
});

socket.on("user-disconnected", (socketId) => {
  if (markers[socketId]) {
    map.removeLayer(markers[socketId]);
    delete markers[socketId];
  }
});
