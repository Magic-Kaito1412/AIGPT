// Please see documentation at https://learn.microsoft.com/aspnet/core/client-side/bundling-and-minification
// for details on configuring this project to bundle and minify static web assets.

// Write your JavaScript code.



document.addEventListener("DOMContentLoaded", () => {

});

let textChat = document.querySelector("#message");
let AiRespond = () =>
{
    // if empty
    if (textValue == null)
     console.log("What's on your mind today?");

    
}


let SendMessage = () =>
{

    const textValue = textChat.value;
    console.log(textValue);
    if (textValue != null)
    //display chats
    document.getElementById('chats').innerHTML =
    `
    <div class="userChats">
    ${textValue}
    </div>
    `;
}