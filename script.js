let randomNumber = Math.floor(Math.random() * 1000) + 1;
let guessCount = 0; // Variable to count the number of guesses
const guessField = document.getElementById('guessField');
const resultMessage = document.getElementById('resultMessage');
const submitGuess = document.getElementById('submitGuess');

submitGuess.addEventListener('click', function() {
    const userGuess = Number(guessField.value);
    guessCount++; // Increment the guess count with each guess

    if (userGuess === randomNumber) {
        resultMessage.textContent = "Congratulations! You guessed the number!";
        
        // Check the number of guesses
        if (guessCount === 10) {
            resultMessage.textContent += " Ahah! You know the secret!";
        } else if (guessCount < 10) {
            resultMessage.textContent += " Either you know the secret or you got lucky!";
        } else {
            resultMessage.textContent += " You should be able to do better!";
        }
        
        guessField.value = '';
        randomNumber = Math.floor(Math.random() * 1000) + 1; // Reset for a new game
        guessCount = 0; // Reset guess count for new game
    } else if (userGuess > randomNumber) {
        resultMessage.textContent = "Too high, try again.";
        guessField.value = '';
    } else if (userGuess < randomNumber) {
        resultMessage.textContent = "Too low, try again.";
        guessField.value = '';
    } else {
        resultMessage.textContent = "Please enter a valid number.";
    }
    
    guessField.focus(); // Focus back on the input field for convenience
});
