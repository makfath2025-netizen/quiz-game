function checkAnswer(choice) {
    let resultText = "";

   if (choice === "BENZ") {
    resultText = "correct! BENZ is the best car in the world.";

   } else {
    resultText = "Wrong answer. Try again.";

   }
    document.getElementById("result").textContent=resultText;
}