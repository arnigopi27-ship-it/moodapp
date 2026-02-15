function setMood(mood){

    let quote = document.getElementById("quote");

    if(mood === "happy"){
        document.body.style.background = "linear-gradient(135deg,#fff176,#ffd54f)";
        quote.innerText = "Keep smiling! Today is your day 🌟";
    }

    else if(mood === "sad"){
        document.body.style.background = "linear-gradient(135deg,#90caf9,#42a5f5)";
        quote.innerText = "It's okay to feel sad. Better days are coming 💙";
    }

    else if(mood === "angry"){
        document.body.style.background = "linear-gradient(135deg,#ef9a9a,#ef5350)";
        quote.innerText = "Take a deep breath. Stay calm ❤️";
    }

    else if(mood === "tired"){
        document.body.style.background = "linear-gradient(135deg,#d1c4e9,#7e57c2)";
        quote.innerText = "You worked hard. Take some rest 😴";
    }
}
