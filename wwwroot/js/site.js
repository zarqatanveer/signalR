// const connection = newSignalR.HubConnectionBuilder().withUrl("/ChatHub").build();

// connection.on("ReceiveMessage", (user, message) => {
//     const li = document.createElement("li");
//     li.TextContent = '${user}:${message}';
//     document.getElementById("messageList").appendChild(li);
// })

// connection.Start().catch(err => console.error(err));

// document.getElementById("sendButton").addEventListener("click", () => {
//     const user = document.getElementById("userInput").value;
//     const message = document.getElementById("messageInput").value;
//     connection.invoke("SendMessage",user,message).catch(err=>console.error(err))
// })

// const connection = new SignalR.HubConnectionBuilder.withUrl("/NoticeHub").build();

// connection.on("ReceiveMessage", (title, details) => {
//     const li = document.createElement("li");
//     li.textContent = '${title}:${detail}';
//     d0cument.getElementById("NoticeList").append(li);
// });

// connection.start.catch(err => console.error(err));

// document.getElementById("postButton").addEventListener("click", () => {
//     const title = getElementById("titleInput").value;
//     const details = getElementById("detailsInput").value;
//     connection.invoke("SendNotice", title, detail).catch(err => console.error(err));
// })
// const connection = new signalR.HubConnectionBuilder().withUrl("/classHub").build();

// function addToList(text) {
//     const li = document.createElement("li");
//     li.textContent = text;
//     document.getElementById("messagesList").appendChild(li);
// }

// connection.on("ReceiveMessage", (user, message) => addToList(`${user}: ${message}`));
// connection.on("UserJoined", user => addToList(`${user} joined`));
// connection.on("ReceiveWelcome", text => addToList(text));

// connection.start().catch(err => console.error(err));

// document.getElementById("joinButton").addEventListener("click", () => {
//     const room = document.getElementById("roomInput").value;
//     const user = document.getElementById("userInput").value;
//     connection.invoke("JoinRoom", room, user).catch(err => console.error(err));
// });

// document.getElementById("sendButton").addEventListener("click", () => {
//     const room = document.getElementById("roomInput").value;
//     const user = document.getElementById("userInput").value;
//     const message = document.getElementById("messageInput").value;
//     connection.invoke("SendToRoom", room, user, message).catch(err => console.error(err));
// });

const connection = new signalR.HubConnectionBuilder().withUrl("/HelpHub").build();

function addToList(text) {
    const li = document.createElement("li");
    li.textContent = text;
    document.getElementById("replyList").appendChild(li);
}
connection.on("QuestionSent", (user, question) => addToList(`${user}: ${question}`));
connection.on("ReceiveReply", reply => addToList(reply));

connection.start().catch(err => console.error(err));

document.getElementById("askButton").addEventListener("click", () => {
    const question= document.getElementById("QuestionInput").value;
    const user = document.getElementById("userInput").value;
    connection.invoke("AskQuestion",user,question).catch(err => console.error(err));
});




