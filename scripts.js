function LoadPage(element, newsource)
{
    document.getElementById(element).src = newsource;
}

class quiz
{
    constructor(questions, answerOptions, rightAnswers) 
    {
        this.questions = questions;
        this.answerOptions = answerOptions;
        this.rightAnswers = rightAnswers;
        this.currentqustion = 0;
        this.quizplacer = document.getElementById("quizgoeshere");
        this.qustionspace = this.createElements();
    }
    generate()
    {
        console.log(this.currentqustion);
        this.qustionspace.innerHTML = "";   
        const q = document.createElement("p");
        q.textContent = this.questions[this.currentqustion];
        q.className="quizQ"
        this.qustionspace.appendChild(q);
    
        for (const answer of this.answerOptions[this.currentqustion]){
            const button = document.createElement("button");
            button.textContent = answer;
            button.className="quizanswerbutton"
            button.addEventListener("click", () => {this.answerHandler(answer)});

            this.qustionspace.appendChild(button);
        }
    }
    answerHandler(answer)
    {
        if (answer == this.rightAnswers[this.currentqustion])
            console.log("right!");
        else
            console.log("wrong!");
    }
    createElements()
    {   
        const quizUI = document.createElement("div");
        const qustionspace = document.createElement("div");
        this.quizplacer.appendChild(quizUI);
        quizUI.appendChild(qustionspace)
        const buttonL = document.createElement("button");
        buttonL.textContent = "previous qustion";
        buttonL.className="quizUIbutton"
        buttonL.addEventListener("click", () => {if (this.currentqustion > 0) this.currentqustion--,
                                                 this.generate()});
        quizUI.appendChild(buttonL)
        
        const buttonR = document.createElement("button");
        buttonR.textContent = "next qustion";
        buttonR.className="quizUIbutton"
        buttonR.addEventListener("click", () => {if (this.currentqustion < this.questions.length-1)this.currentqustion++,
                                                 this.generate()});
        quizUI.appendChild(buttonR)
        return qustionspace
        
    }
    /*maybe send N of questions*/ 
    /*blomman får en delta +-1 i method call*/ 
}