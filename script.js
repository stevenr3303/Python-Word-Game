let word_bank = [
  "apple", "grape", "pearl", "stone", "light",
  "brave", "crane", "chair", "flame", "sugar",
  "train", "earth", "sound", "magic", "plant",
  "spice", "water", "cloud", "dream", "house"
];

let word = word_bank[Math.floor(Math.random() * word_bank.length)];

let guessedWord = Array(word.length).fill('_');
let attempts = 5;

document.getElementById("wordDisplay").innerText = guessedWord.join(" ");

function makeGuess() {
    let guess = document.getElementById("userinput").value.toLowerCase();
    document.getElementById("userinput").value = "";

    if (guess && word.includes(guess)) {
        for (let i = 0; i < word.length; i++) {
            if (word[i] === guess) {
                guessedWord[i] = guess;
            }
        }
        document.getElementById("status").innerText = `Good guess! ${guess} is in the word.`;
    } else {
        attempts--;
        document.getElementById("status").innerText = `Sorry, ${guess} is not in the word. Attempts left: ${attempts}`;
    }

    document.getElementById("wordDisplay").innerText = guessedWord.join(" ");

    if (!guessedWord.includes("_")) {
        document.getElementById("status").innerText = `🎉 Congratulations! You guessed the word: ${word}`;
        disableInput();
    } else if (attempts === 0) {
        document.getElementById("status").innerText = `💀 Game over! The word was: ${word}`;
        disableInput();
    }
}

function disableInput() {
    document.getElementById("userinput").disabled = true;
}

function checkGuess(){
    let guess = document.getElementById("userinput").value.toLowerCase();
    let boxes = document.querySelectorAll("board .box");
    for(let i = 0; i < word.length(); i++){
        boxes[i]=innerText = guess[i] // show letter in box
    }
    if (guess[i] === word[i]) {
      boxes[i].style.backgroundColor = "green"; // correct spot
      boxes[i].style.color = "white";
    } else if (word.includes(guess[i])) {
      boxes[i].style.backgroundColor = "gold"; // letter in word but wrong place
      boxes[i].style.color = "black";
    } else {
      boxes[i].style.backgroundColor = "lightgray"; // wrong letter
      boxes[i].style.color = "black";
    }
  }


