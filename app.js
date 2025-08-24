const express = require("express");
const http = require("http");
const socketio = require("socket.io");
const path = require("path");

// Utilising the modules
const app = express();
const server = http.createServer(app);
const io = socketio(server);

app.set("view engine", "ejs");
app.use(express.static(path.join(__dirname, "public")));
io.on("connection", (socket) => {
  socket.on("send-location", (locationData) => {
    io.emit("receive-location", { id: socket.id, ...locationData });
  });

  socket.on("disconnect", () => {
    io.emit("user-disconnected", socket.id);
  });
});
app.get("/", (req, res) => res.render("index"));

server.listen(3000, () => {
  console.log(`Server is running at PORT: 3000`);
});
