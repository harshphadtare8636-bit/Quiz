let namebox = document.getElementById("playerbox");
let name1 = localStorage.getItem("naam");

let showName = ()=>{
    namebox.textContent = "Player : "+name1;
}
showName();

let index = 0;
let score = 0;
let a1 = [];

let loadQuestion = async ()=>
{
    a1 = await  fetch ("./quiz.json");
    a1 = await a1.json();
    showQuestion();
}

let questionBox = document.getElementById("question");
let optionbox = document.getElementById("options");
let nextbtn = document.getElementById("next-btn");
let current ;


let showQuestion =  ()=>
{
    console.log(a1);
     current = a1[index];
    questionBox.textContent = current.question;
    current.options.forEach(
        (str,i)=>
        {
            let b1 = document.createElement("button");
            b1.textContent = str;
            b1.classList.add("option-btn");
            b1.addEventListener("click",()=>
            {
                checkAnswer(i);

            }
        );
            optionbox.appendChild(b1);
        }
    );
}

let nextQuestion = ()=>
{
    index++;
    optionbox.innerHTML = "";
    if(index>=a1.length)
    {
        questionBox.textContent = "Quiz completed";
        nextbtn.style.display = "None";
        return;
    }
    showQuestion();
}

let scoreTAg = document.getElementById("score");
let checkAnswer = (click_index)=>
{
    let rightans = current.correct ;

    if (rightans === click_index)
    {
        score++;
        scoreTAg.textContent = "Score : "+score;
        _
    }


    let buttonArray = document.querySelectorAll(".option-btn");
    console.log(buttonArray);

    buttonArray.forEach(
        (btn,i)=>
        {
            btn.disabled = true;
            if(i === current.correct)
            {
                btn.style.backgroundColor = "green";
                return;
            }
            btn.style.backgroundColor = "red";
        }
    );
}

loadQuestion();