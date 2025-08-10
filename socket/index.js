const io = require("socket.io")(8900, {
  cors: {
    origin: "http://localhost:3000",
  },
});

let users = [];

const addUser = (userId, socketId) => {
  !users.some((user) => user.userId === userId) &&
    users.push({ userId, socketId });
};

const removeUser = (socketId) => {
  users = users.filter((user) => user.socketId !== socketId);
};

const getUser = (userId) => {
  return users.find(user => user.userId === userId);
};

io.on("connection", (socket) => {
  //when ceonnect
  console.log("a user connected.");

  //take userId and socketId from user
  socket.on("addUser", (userId) => {
  console.log(userId);
    addUser(userId, socket.id);
    io.emit("getUsers", users);
  });
 socket.on("getUser",(userId)=>{
 console.log(userId);
  io.emit("getUsers", users);

 }) 

  socket.on("joinroom",(room)=>{
  socket.join(room);
  console.log(room);
})
socket.on("senddata",(room)=>{
io.to(room).emit("newmessage","Hello everyone welcome");
});

  //send and get message
  socket.on("sendMessage", ({ senderId, receiverId, text }) => {
    const user = getUser(receiverId);
    //console.log("rbtgtrbug");

    user && io.to(user.socketId).emit("getMessage", {
      senderId,
      text,
    });
  });

  //when disconnect
  socket.on("disconnect", () => {
    console.log("a user disconnected!");
    removeUser(socket.id);
    io.emit("getUsers", users);
  });
});
