let question = document.getElementById('question')
let optionsDiv = document.querySelector('.options ol')
let msg = document.querySelector('.msg-section #msg')
let currentQuestion = null;
let score = document.querySelector('#score-num')
let skip = document.querySelector('#skip')
let questionCount = 0;
const totalQuestions = 10;
let restart = document.querySelector('#restart')






 async function start(){
optionsDiv.innerHTML = '';
msg.style.display = 'none';

    let data =  await fetch('https://the-trivia-api.com/api/questions?limit=1&categories=general_knowledge')
    let response =  await data.json()
    console.log(response)
     currentQuestion = response[0]
    question.textContent = currentQuestion.question;
console.log("response.question")

let alloptions = [...response[0].incorrectAnswers, response[0].correctAnswer]
alloptions.sort(()=>Math.random()-0.5)

alloptions.forEach(Option=>{
    let li = document.createElement('li');
    li.textContent = Option;
    optionsDiv.appendChild(li);
});


}

start();

optionsDiv.addEventListener('click',(e)=>{
   const clicked = e.target.closest('li');


   const alloptions = optionsDiv.querySelectorAll('li');
   alloptions.forEach(li => {
    li.style.background = '';
    li.style.color = ''
   })

    questionCount++;

   if(clicked.textContent === currentQuestion.correctAnswer){
    clicked.style.background = 'green'
    clicked.style.color = 'wheat'
    msg.textContent = 'Congrajulations! "Your selected option is correct"'
    msg.style.color = 'green'
    msg.style.background = "black";
    msg.style.display = 'block'
    score.textContent = Number(score.textContent) + 1;
    
    

   }else{
    clicked.style.background = 'red'
    clicked.style.color = 'wheat'
    msg.textContent = 'oops! "Your selected option is wrong"'
    msg.style.color = 'red'
    msg.style.background = "black";
    msg.style.display = 'block'
    

   }

  if (questionCount >= totalQuestions) {
    msg.textContent = `🏁 Quiz finished! You got ${score.textContent} out of ${totalQuestions} correct.`;
    restart.style.display = 'block'
    msg.style.color = 'wheat'
    return;
   
  }

  setTimeout(()=>{
        start();
    },900)
})

skip.addEventListener('click',()=>{
    setTimeout(()=>{
        start();
    },900)
})

restart.addEventListener('click',()=>{
    score.textContent = '0';
    questionCount = 0; 
    msg.style.display = 'none'; 
    restart.style.display = 'none'; 
    start();
});

