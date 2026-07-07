const quizData = [
  {
      question: "What does DOM stand for?",
      options: [
          "Document Order Model",
          "Document Object Model",
          "Data Object Method",
          "Direct Object Management"
      ],
      correct: 1
  },
  {
      question: "Which method selects by ID?",
      options: [
        "getElementById()",
        "querySelectorAll()",
        "getElement()",
        "getElementsByClassName()"
      ],
      correct: 0
    },
    {
      question: "Which event fires on input change?",
      options: ["click", "submit", "change", "keydown"],
      correct: 2
    }
];

let question=[...quizData].sort(()=>Math.random()-0.5)
let currentQuestion=0;
let score=0;
let timer;
let timeLeft;

const questionEl=document.getElementById('question')
const optionEl=document.getElementById('options')
const nextBtn=document.getElementById('next-btn')
const timerEl=document.getElementById('timer')
const resultEl=document.getElementById('result')

function loasQstn(){
    clearInterval(timer);
    timeLeft=15;
    updateTimer();
    timer=setInterval(countDown,1000)
  const q=question[currentQuestion]
  questionEl.textContent=`Q${currentQuestion+1}.${q.question}`
  optionEl.innerHTML=" "
  q.options.forEach((option,index)=>{
    const btn=document.createElement('button') 
    btn.classList.add('option-btn')
    btn.textContent=option
    btn.addEventListener('click',()=>selectAnswer(index,true))
    optionEl.appendChild(btn)
  })
  nextBtn.style.display='none'
}
loasQstn();


function countDown(){
    timeLeft--;
    updateTimer();
    if(timeLeft===0)
    {
        clearInterval(timer);
        selectAnswer(question[currentQuestion]?.correct,false)
    }
}

function updateTimer()
{
    timerEl.textContent=`🕰️ ${timeLeft}s`
}

function selectAnswer(index,shouldScore){
    const q=question[currentQuestion]
    const buttons=document.querySelectorAll('.option-btn')
    buttons.forEach(btn=>btn.disabled=true)
    if(index===q.correct)
    {
        updateTimer && score++;
        buttons[index].classList.add('correct')
    }
    else{
        buttons[index].classList.add('wrong')
        buttons[q.correct].classList.add('correct')
    }
    nextBtn.style.display='inline-block'
}


nextBtn.addEventListener('click',()=>{
    currentQuestion++;
    if(currentQuestion<question.length){
        loasQstn();
    }
    else{
        showResult();
    }
})

function showResult()
{
    nextBtn.style.display='none'
    const highScore=localStorage.getItem('quizHighScore')||0

    const isNew=score>highScore;

    if(isNew)
    {
        localStorage.setItem('quizHighScore',score)
    }

    resultEl.innerHTML=`
    <h2>Hurreey || Quiz Completed</h2>
    <p>You have scored ${score} out of ${question.length} questions</p>
    <p>High Score : ${Math.max(score,highScore)}</p>
    ${isNew? "Hey new High Score":""}
    <button onclick="location.reload()">Play Again</button>

    `

}
