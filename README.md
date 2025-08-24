
A simple real-time location tracking app using **Express**, **Socket.IO**, and **Leaflet**. Each connected user shares their live location on a shared map.

---

## 📁 Project Structure

```text
RealTime-Location-Tracker/
├── app.js           # Express + Socket.IO backend
├── public/
│   └── script.js    # Frontend JS (location, sockets, map)
├── views/
│   └── index.ejs    # Renders the map UI
└── package.json
```


## 🔁 App Flow

1. Client opens the page and allows location access.
2. Location updates are sent to the server via Socket.IO.
3. Server broadcasts those updates to all connected clients.
4. Clients display/update markers for each user on a Leaflet map.
5. When a user disconnects, their marker is removed.

---

## ⚙️ Local Setup

```bash
# 1. Clone the repo
git clone https://github.com/AmulSharma12/RealTime-Location-Tracker.git
cd RealTime-Location-Tracker

# 2. Install dependencies
npm install

# 3. Run the server (make sure it's bound to 0.0.0.0 for mobile access)
node app.js
