function showGreetings() {
  const name = document.getElementById("username").value.trim();
  const emotion = document.getElementById("emotion").value.trim();
  const hours = new Date().getHours();

  let timeMsg =
    hours < 12 ? "Good Morning" :
    hours < 18 ? "Good Afternoon" :
    "Good Evening";


  let emotionMsg =
    emotion.toLowerCase() === "happy" ? " Glad you're feeling great!" :
    emotion.toLowerCase() === "tired" ? " Take a break & relax." :
    emotion.toLowerCase() === "excited" ? " Love the energy!" :
    " Have a good day!";

 
  const greetingText = `${timeMsg}, ${name}! ${emotionMsg}`;


  const messageEl = document.getElementById("greeting");
  messageEl.textContent = greetingText;
  messageEl.style.animation = "fadeslide 0.8s ease forwards";
}