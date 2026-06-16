
// creating an array to store all the questions
const quizQuestions=[
    {
        question:'What is the output? console.log(type of true)',
        options:["boolean", "string", "object","undefined"],
        answer: "boolean"
    },

    {
        type: "multiple",
        question:"Which declaration can not be re-assigned?",
        options:["var", "let", "const","define"],
        answer: "const" 
    
    },
    
    {
        question: "What is the output? console. log(10=='10')",
        options: ["true", 'false', "error", "undefined"],
        answer: "true"
    },

    {
        question: "Which method removes the last item from the array?",
        options: ["push()", "shift()", "pop()", "splice()"],
        answer: "pop()"
    },

    {
        question:"What is the output? console.log('Programming' .length)",
        options:[9, 10, 11, 12],
        answer: 11
    },
    
    {
     question: "Difference between : variable declaration and variable initialization.",
     options: ["Declaration creates a variable, initialization assigns a value to it.", "Declaration assigns a value to a variable, initialization creates the variable.", "Declaration and initialization are the same thing.", "Declaration is for creating variables, initialization is for assigning values."],
     answer: "Declaration creates a variable, initialization assigns a value to it."
    },

    {
        question: "Explain the difference between == and ===",
        options: ["== checks for value equality, while === checks for both value and type equality.", "== checks for type equality, while === checks for value equality.", "== and === are the same and can be used interchangeably.", "== checks for reference equality, while === checks for value equality."],
        answer: "== checks for value equality, while === checks for both value and type equality."
    },

    {
        question:" Which method checks whether an array contains avalue?",
        options: ["includes()", "()", "find()", "filter()"],
        answer: "includes()"
    },

    {
        question: "how does a do...while loop work?",
        options: ["Executes the block of code once, repeats the loop as long as a specified condition is true.", "Executes the block of code only if a specified condition is true.", "Executes the block of code for each element in an array.", "Executes the block of code a specified number of times."],
        answer: "Executes the block of code once, and then repeats the loop as long as a specified condition is true."
    },

    {
        question: "Which one is an example of a JavaScript event?",
        options: ["clicking a button", "variable declaration", "function call", "loop statement"],
        answer: "clicking a button"
    }
]

//setting the current question index and score
let currentQuestionIndex = 0;  
let score = 0;

//getting my html content using the IDs

const quizContent =document.getElementById("quizContent");
const resultContent = document.getElementById("result");

const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const answerElement = document.getElementById("answer");
const nextButton = document.getElementById("nextBtn");

const restartButton = document.getElementById("restart")

//display the questions and options
function showQuiz(){
    let qstn = quizQuestions[currentQuestionIndex]; //gets the current question object
    questionElement.textContent = qstn.question; //the text inside id question matches the question property
    optionsElement.innerHTML = ""; //clears out the old options
    answerElement.textContent = ""; //clears the old answers

    // hides the next and restart button so that the user doesnot press them prematurely
    nextButton.style.display = "none"; 
      quizContent.style.display = "block";
    if (restartButton) restartButton.style.display = "none";
     

    qstn.options.forEach(option => {  //loops though the options in the item list
// a button with option text is created attached with click event listener which will check the answer with the specific text selected
        let optionBtn = document.createElement("button");
        optionBtn.textContent = option;
        optionBtn.addEventListener("click", () => checkAnswer(option));
        optionsElement.appendChild(optionBtn);
    } );
}



//checking what was selected

function checkAnswer(selectedOption){
    let correctAnswer = quizQuestions[currentQuestionIndex].answer;// sets the current answer index as the correct answer
        
    
    const allButtons = optionsElement.querySelectorAll("button");
    allButtons.forEach(button => {
        button.disabled = true;  //when an option button is chosen. the options are disabled
    });
    
    
    if(selectedOption === correctAnswer){  //with a correct option selected, there comes a message for correct and the current score is increased by 1
        score++;
        answerElement.textContent = "Correct!";
    } else {
        answerElement.textContent = "Wrong! The correct answer is: " + correctAnswer; //if a wrong option is selected, then a message showing that the  answer is wrog and the correct version comes out
    }
    nextButton.style.display = "block";  //the button to the next question. its style changes from none to block
}

nextButton.addEventListener("click", () => {    // clicking next immediately moves  your currentQuestionIndex by 1
    currentQuestionIndex++;
    if(currentQuestionIndex < quizQuestions.length){
        showQuiz();

    } else {
        quizContent.style.display = "none";  //it checks 4 remaining questionsin the array, if yes, it displays the next
        resultContent.textContent = `Quiz Completed! Your score is ${score} out of ${quizQuestions.length}.`;   // if no, it shows the score
       


//restarting
        if (restartButton) {
            restartButton.style.display = "block";// this changes the nextbutton display from none to block
        }
    }   
});

if (restartButton) {
    restartButton.addEventListener("click", () => {
        currentQuestionIndex = 0;
        score = 0;
        resultContent.textContent = ""; // Clear out old results text the indicies go back to zero
        showQuiz();
    });
}



//initial call to display the first question
showQuiz();







