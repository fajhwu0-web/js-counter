let main = document.querySelector('main');
let startBtn = document.getElementById('startBtn');
let timer = document.getElementById('timer');
let correctOutput = document.getElementById('correctCounter');
let incorrectOutput = document.getElementById('incorrectCounter');

let correctAnswer;
let operators = ['+', '-', '*', '/'];
let isAnswered = false;
let leftTime = 5;
let timerHandler;
let correctCounter = 0;
let incorrectCounter = 0;


function createQuestion() {
    let number1;
    let number2;
    // выбираем случайный оператор
    let operator = operators[randint(0, 3)];
    if (operator == '*') {
        number1 = randint(1, 15);
        number2 = randint(1, 15);
    }
    else if (operator == '/') {
        number1 = randint(10, 100);
        number2 = randint(2, 10);
    }
    else {
        number1 = randint(-100, 100);
        number2 = randint(-100, 100);
    }
    

    correctAnswer = eval(`${number1} ${operator} ${number2}`);
    let expression = `${number1} ${operator} ${number2} = `;


    let answers = [];
    for (let i = 0; i < 5; i++) {
        let newAnswer;
        while (answers.includes(newAnswer) || newAnswer == undefined || newAnswer == correctAnswer)  {
            newAnswer = correctAnswer + randint(-10, 10);
        }
        if (operator == '/') {
            newAnswer = Number(newAnswer.toFixed(1));
        }
        answers.push(newAnswer);
    }
    
    if (operator == '/') {
        correctAnswer = Number(correctAnswer.toFixed(1));
    }

    // вместо рандомного не правильного ответа вставляем правильный 
    answers[randint(0, 4)] = correctAnswer;

    main.innerHTML = `
        <p id="question">${expression}</p>
        <div class="answers">
            <button class="answerBtn" onclick="checkAnswer(event)">${answers[0]}</button>
            <button class="answerBtn" onclick="checkAnswer(event)">${answers[1]}</button>
            <button class="answerBtn" onclick="checkAnswer(event)">${answers[2]}</button>
            <button class="answerBtn" onclick="checkAnswer(event)">${answers[3]}</button>
            <button class="answerBtn" onclick="checkAnswer(event)">${answers[4]}</button>
        </div>

        <button id="nextBtn" onclick="next()">Next</button>
    `
}

function start(){
    correctCounter = 0;
    incorrectCounter = 0;
    leftTime = 5;
    correctOutput.innerHTML = 0;
    incorrectOutput.innerHTML = 0;
    createQuestion();
    timer.innerHTML = formatTime(leftTime);
    timerHandler = setInterval(function(){
        leftTime--;
        timer.innerHTML = formatTime(leftTime);
        if(leftTime === 0){
            clearInterval(timerHandler);
        }
    }, 1000);

}

function formatTime(seconds){
    let minutes = Math.floor(seconds / 60);
    seconds = seconds % 60;
    if(minutes < 10){
        minutes = "0" + minutes;
    }

    if(seconds < 10){
        seconds = "0" + seconds;
    }
    return `${minutes}:${seconds}`;
}


function next(){
    if (isAnswered){
        isAnswered = false;
        if(leftTime === 0){
            showResults();
        }
        else{
            createQuestion();
        }
    }
}

function showResults(){
    main.innerHTML = `
        <h2>Time is over</h2>
        <p>Correct answers: ${correctCounter}</p>
        <p>Incorrect answers: ${incorrectCounter}</p>
        <p>Total: ${correctCounter + incorrectCounter}</p>
        <button id="startBtn" onclick="start()">Restart</button>
    `
}

function checkAnswer(event){
    if (!isAnswered){
        isAnswered = true;
        let btn = event.target;
        if (btn.innerHTML == correctAnswer){
            correctOutput.innerHTML = ++correctCounter;
            btn.classList.add('correct');
        }
        else {
            incorrectOutput.innerHTML = ++incorrectCounter;
            btn.classList.add("wrong");
        
        }
    }
} 



function randint(min, max) {
    return Math.floor(min + Math.random() * (max - min + 1));
}


