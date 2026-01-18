let guess;

let alive = 3;
let number = Math.floor(Math.random() * 6) + 1;
let highScore = 0;
const messageEl = document.getElementById("message");
const inputEl = document.getElementById("guess");
const playAgainBtn =document.getElementById("playAgain");
const livesEl = document.getElementById("lives");
const highScoreEl = document.getElementById("highScore");

livesEl.textContent = "Lives: " + alive;
highScoreEl.textContent = "High Score: " + highScore;

submitGuess.addEventListener("click", function() {
    let guess = parseInt(inputEl.value);
    startGame(guess);
});
playAgainBtn.addEventListener("click", function() {
    number = Math.floor(Math.random() * 6) + 1; 
    inputEl.value = "";                          
    messageEl.textContent = "Game restarted! Enter your guess.";
    alive = 3;
livesEl.textContent = "Lives: " + alive;
 inputEl.disabled = false; 

   
});




function startGame(guess) 
{
    
 
    if (guess < 1 || guess > 6 || isNaN(guess)) {
        messageEl.textContent = "Please enter a valid number (1-6)";
    } 
    else if (guess === number) {
        messageEl.textContent = "You won!";
         inputEl.disabled = true;
livesEl.textContent = "Lives: " + alive; 
  highScore++;
        highScoreEl.textContent = "High Score: " + highScore;
        return;
    } 
    else if (guess < number) {
        messageEl.textContent = "Your guess is too low";
        alive--;
         livesEl.textContent = "Lives: " + alive; // update on screen
     
    } 
    else if (guess > number) {
        messageEl.textContent = "Your guess is too high";
        alive--;
         livesEl.textContent = "Lives: " + alive; // update on screen
       
    }

   if (alive === 0) {
    messageEl.textContent = `Game Over! The number was ${number}`;
    inputEl.disabled = true;  
}
}


