let number = Number(Math.trunc(Math.random() * 20 + 1));

const checkNum = document.querySelector(".check")
const input = document.getElementById("guessed");
const hl = document.getElementById("high-low");
const rightAnswer = document.getElementById("right-answer");
const scoreEl = document.querySelector(".score");
const highScore = document.querySelector(".high-score");
const tryAgain = document.querySelector(".try-again")
let score = 20;
let initialHighScore = 0;

function higherMsg(greater, correct, faild){
    hl.textContent = greater;
    if(correct){
        rightAnswer.textContent = number;
    }
    if (faild) {
        input.disabled = true;
        score = 0
    }
}

checkNum.addEventListener("click", (e) => {
    const guess = Number(input.value);
    const valid = guess === number;
    const fail = score === 0

    // To check if the number is higher, lower or the correct number
    if(guess > number){
        score--
        higherMsg("It is a lower number", valid, fail)
        scoreEl.textContent = score
    }
    else if (guess < number){
        score--
        higherMsg("It is a higher number", valid, fail)
        scoreEl.textContent = score
    }
    else{
        higherMsg("Yaay you guessed right!", valid, fail)
        if(score > initialHighScore){
            initialHighScore = score;
            highScore.textContent = initialHighScore;
            addTask()
        }
    }
});

// Adding the highscore to the local storage
function addTask(){
    localStorage.setItem("score", JSON.stringify(initialHighScore))
}

const saveHighScore = Number(localStorage.getItem(("score")))
if(saveHighScore){
    highScore.textContent = saveHighScore;
    initialHighScore = saveHighScore;
}

// localStorage.clear();

// To restart the game

tryAgain.addEventListener("click", (e) =>{
    rightAnswer.textContent = "?";
    input.value = "";
    score = 20;
    scoreEl.textContent = score;
    input.disabled = false;
    number = Number(Math.trunc(Math.random() * 20 + 1));
});

const cards = document.querySelector(".card");

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        // entry.target.classList.toggle("normal", entry.isIntersecting);
        // observer.unobserve(entry.target)
        
        // An alternative to the toggle using conditional statement
        if(entry.isIntersecting){
            entry.target.classList.add("normal");
            // observer.unobserve(entry.target)
        }
    });
},
{
    // threshold: 0.1,
    // rootMargin: "-100px"
});

 observer.observe(cards);