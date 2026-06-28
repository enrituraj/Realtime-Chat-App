const { instrument } = require("@socket.io/admin-ui")
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');
const cors = require('cors');

const app = express();
const server = http.createServer(app);

const allowedOrigins = [
  "http://localhost:5173",
  "https://admin.socket.io"
];

const io = new Server(server, {
  cors: {
    origin: (origin, callback) => {
      if (!origin) return callback(null, true); // mobile apps / curl

      if (allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      return callback(new Error("Not allowed by CORS"));
    },
    credentials: true
  }
});

instrument(io,{auth:false,namespaceName:"/admin"})

// const io = new Server(server, {
//   cors: {
//     origin: ["http://localhost:5173","https://admin.socket.io"],
//     methods: ["GET", "POST"],
//     credentials: true
//   }
// });


// app.use(cors({
//   origin: ["http://localhost:5173","https://admin.socket.io"]
// }));

app.use(cors({
  origin: (origin, callback) => {
    if (!origin) return callback(null, true);

    if (allowedOrigins.includes(origin)) {
      return callback(null, true);
    }

    callback(new Error("Not allowed by CORS"));
  },
  credentials: true
}));


io.on('connection', (socket) => {
    console.log('A user connected');
    console.log(socket.id)
    socket.on('chat message', (msg,room) => {
        console.log('Message received:', msg);
        // io.emit('chat message', msg);
        if(room  === ""){
            socket.broadcast.emit("chat message",msg)
        }else{
            socket.to(room).emit("chat message",msg)
        }
    });

    socket.on("join-room",(room,cb)=>{
        socket.join(room)
        cb(`joined ${room}`)
    })

    socket.on('disconnect', () => {
        console.log('A user disconnected');
    });
});



const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});