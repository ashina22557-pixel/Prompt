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
let waitingForTitle = false;
let waitingForYes = false;

function speak(text){
    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(text);
    speech.rate = 1;
    speech.pitch = 1;
    speech.volume = 1;

    speech.onend = function(){

        if(waitingForTitle || waitingForYes){
            recognition.start();
        }

    };

    window.speechSynthesis.speak(speech);
}

micBtn.onclick = function(){

    status.innerHTML = "🎤 Listening...";
    recognition.start();

}

recognition.onresult = function(event){

    const command = event.results[0][0].transcript.toLowerCase();

    chat.innerHTML += "<br><b>You:</b> " + command;

    // STEP 1
    if(command.includes("hello")){

        waitingForTitle = true;

        let reply = "Welcome. Please tell me, should I address you as Sir or Ma'am?";

        chat.innerHTML += "<br><br><b>Jarvis:</b> " + reply;

        speak(reply);

        return;
    }

    // STEP 2
    if(waitingForTitle){

        if(command.includes("sir")){

            title = "Sir";
            waitingForTitle = false;
            waitingForYes = true;

            let reply =
            "Welcome Sir. I am Jarvis, the AI Assistant of the Department of Computer Science with Artificial Intelligence. Our department is delighted to invite you to the PROMPT Association Day event. Thank you for your valuable time. I am here to invite your good self to our PROMPT Association Day. May I present the invitation?";

            chat.innerHTML += "<br><br><b>Jarvis:</b> " + reply;

            speak(reply);

            return;
        }

        if(
            command.includes("ma'am") ||
            command.includes("madam") ||
            command.includes("mam")
        ){

            title = "Ma'am";
            waitingForTitle = false;
            waitingForYes = true;

            let reply =
            "Welcome Ma'am. I am Jarvis, the AI Assistant of the Department of Computer Science with Artificial Intelligence. Our department is delighted to invite you to the PROMPT Association Day event. Thank you for your valuable time. I am here to invite your good self to our PROMPT Association Day. May I present the invitation?";

            chat.innerHTML += "<br><br><b>Jarvis:</b> " + reply;

            speak(reply);

            return;
        }

        let reply = "Please say Sir or Ma'am.";

        chat.innerHTML += "<br><br><b>Jarvis:</b> " + reply;

        speak(reply);

        return;
    }

    // STEP 3
    if(waitingForYes){

        if(command.includes("yes")){

            waitingForYes = false;

            let reply = "Certainly " + title + ". Presenting the invitation now.";

            chat.innerHTML += "<br><br><b>Jarvis:</b> " + reply;

            speak(reply);

            scanner.style.display = "block";

            return;
        }

        let reply = "Please say Yes if I may present the invitation.";

        chat.innerHTML += "<br><br><b>Jarvis:</b> " + reply;

        speak(reply);

        return;
    }

}

recognition.onerror = function(){

    status.innerHTML = "Please allow microphone permission.";

}
        
