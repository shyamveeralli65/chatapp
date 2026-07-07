const socket = new WebSocket("ws://localhost:3000");

const messagesDiv = document.getElementById("messages");
const input = document.getElementById("messageInput");

socket.onopen = () => {
    console.log("Connected to server");
};

socket.onmessage = (event) => {
    const msg = document.createElement("div");

    msg.classList.add("message");
    msg.textContent = event.data;

    messagesDiv.appendChild(msg);

    messagesDiv.scrollTop =
        messagesDiv.scrollHeight;
};

function sendMessage() {
    const message = input.value.trim();

    if (message === "") {
        return;
    }

    socket.send(message);

    input.value = "";
}