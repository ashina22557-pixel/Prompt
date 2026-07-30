const micBtn = document.getElementById("micBtn");
const status = document.getElementById("status");
const chat = document.getElementById("chat");
const scanner = document.getElementById("scanner");

const SpeechRecognition =
window.SpeechRecognition || window.webkitSpeechRecognition;

const recognition = new SpeechRecognition();

recognition.lang = "en-US";
recognition.continuous = false;
recognition.interimResults = false;

let title = "";
let welcomed = false;

function speak(text){
    const speech = new SpeechSynthesisUtterance(text);
    speech.rate = 1;
    speech.pitch = 1;
    speech.volume = 1;
    window.speechSynthesis.speak(speech);
}

micBtn.onclick = function(){

    status.innerHTML = "🎤 Listening...";
    recognition.start();

}

recognition.onresult = function(event){

    const command = event.results[0][0].transcript.toLowerCase();

    chat.innerHTML += "<br><b>You:</b> " + command;

    // Ask Sir or Ma'am only once
    if(!welcomed){

        if(command.includes("sir")){

            title = "Sir";
            welcomed = true;

            let reply = "Welcome Sir. I am Jarvis, the AI Assistant of the Department of Computer Science with Artificial Intelligence.";

            speak(reply);

            chat.innerHTML += "<br><br><b>Jarvis:</b> " + reply;

        }

        else if(command.includes("ma'am") || command.includes("madam")){

            title = "Ma'am";
            welcomed = true;

            let reply = "Welcome Ma'am. I am Jarvis, the AI Assistant of the Department of Computer Science with Artificial Intelligence.";

            speak(reply);

            chat.innerHTML += "<br><br><b>Jarvis:</b> " + reply;

        }

        else{

            let reply = "Welcome. Please tell me, should I address you as Sir or Ma'am?";

            speak(reply);

            chat.innerHTML += "<br><br><b>Jarvis:</b> " + reply;

        }

        return;

    }

    if(command.includes("department")){

        let reply = "Our department conducts innovative Artificial Intelligence events including AI Vision Arena and AI Reel Battle.";

        speak(reply);

        chat.innerHTML += "<br><br><b>Jarvis:</b> " + reply;

    }

    else if(command.includes("event")){

        let reply = "Our department is delighted to invite you to the PROMPT Association Day event. Thank you for your valuable time. I am here to invite your good self to our PROMPT Association Day. May I present the invitation?";

        speak(reply);

        chat.innerHTML += "<br><br><b>Jarvis:</b> " + reply;

    }

    else if(command.includes("yes")){

        let reply = "Certainly " + title + ". Presenting the invitation now.";

        speak(reply);

        chat.innerHTML += "<br><br><b>Jarvis:</b> " + reply;

        scanner.style.display = "block";

    }

    else{

        let reply = "Sorry " + title + ". Please ask about the department or the event.";

        speak(reply);

        chat.innerHTML += "<br><br><b>Jarvis:</b> " + reply;

    }

    status.innerHTML = "Click the microphone and start speaking...";

}

recognition.onerror = function(){

    status.innerHTML = "Please allow microphone permission.";

}
