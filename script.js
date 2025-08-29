const socket = io();

function sendMessage() {
  const input = document.getElementById("msg");
  if (input.value.trim() !== "") {
    socket.emit("chat message", input.value);
    input.value = "";
  }
}

socket.on("chat message", (msg) => {
  const chat = document.getElementById("chat");
  const li = document.createElement("li");
  li.textContent = msg;
  chat.appendChild(li);
});
