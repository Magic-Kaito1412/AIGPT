
let submitButton = document.querySelector("[type='submit']");  // textBox direct call
const textChat = document.querySelector("#message");

document.addEventListener("DOMContentLoaded", () => {
    AiRespond();
    submitButton.disabled = true;
});


textChat.addEventListener("input", () => { 
    submitButton.disabled = textChat.value.trim() === "";
});


let AiRespond = (value) =>
{
    const textChat = document.querySelector("#message"); //gets textbox selector
    const textValue = textChat.value;
    let response;
    // if empty
    if (textValue.trim() === "") {
        response = "What's on your mind today?";
        console.log(response);
    } else if (value == "what are you doing?")
        response = "nothing much just chilling"

    if (response != null)
    {
    document.getElementById('chats').innerHTML +=`
    <div class="aiChats">
    ${response}
    </div>
    `;
    }    
  
}


let SendMessage = () =>
{
    const textChat = document.querySelector("#message"); //gets textbox selector
    const textValue = textChat.value;
    console.log(textValue);
  
    if (textValue != null)
    {

        //display chats
        document.getElementById('chats').innerHTML +=
            `
    <div class="userChats">
    ${textValue}
    </div>
    `;
    }
    AiRespond(textValue);
    textChat.value = "";
    submitButton.disabled = textChat.value.trim() === "";
   
}