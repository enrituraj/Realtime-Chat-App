import {io} from "socket.io-client"

const joinRoomButton = document.getElementById("room-btn")
const messageInput = document.getElementById("message-input")
const roomInput = document.getElementById("room-input")
const form = document.getElementById("form")


const socket = io("http://localhost:3000")

socket.on("connect",()=>{
  displayMessage(`you are connected to ${socket.id}`,"top")
})

socket.on("chat message",(message)=>{
  displayMessage(message,"left")
})

form.addEventListener("submit", (e)=>{
    e.preventDefault();
    const message = messageInput.value;
    const room = roomInput.value;

    if(message === "") return
    displayMessage(message,"right")

    // socket.emit("chat message",message)
    socket.emit("chat message",message,room)
    messageInput.value = ""

})


joinRoomButton.addEventListener("click",()=>{
    const room = roomInput.value
    socket.emit("join-room",room,message => {
      displayMessage(message,"top")
    })

})

function displayMessage(message,pos){
    const div = document.createElement("div")
    div.classList.add("msg",pos)
    div.textContent = message
    document.getElementById("message-container").append(div)
}