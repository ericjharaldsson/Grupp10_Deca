
class quiz
{
    constructor(questions, answerOptions, rightAnswers, pagename) 
    {
        this.questions = questions;
        this.answerOptions = answerOptions;
        this.rightAnswers = rightAnswers;
        if((this.questions.length !== this.answerOptions.length || 
            this.answerOptions.length !== this.rightAnswers.length)){
            console.log("qustion data error", pagename);
        }
        this.currentqustion = 0;
        this.output = [location.pathname.split("/").pop(),[]]

        this.quizplacer = document.getElementById("quizgoeshere");
        this.qustionspace = this.createElements();
        document.getElementById("testp").innerHTML = "test";
    }
    generate()
    {
        console.log("quiz created", Date.now());
        console.log(this.currentqustion,this.output[0]);
        console.log(this.output[1]);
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
        if (answer == this.rightAnswers[this.currentqustion]){
           // console.log("right!", this.currentqustion);
            this.output[1][this.currentqustion] = 1;
        }
        else{
           // console.log("wrong!", this.currentqustion);
            this.output[1][this.currentqustion] = 0;
        }
        window.parent.postMessage(this.output,"*");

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

function listenForAData(Qdata)
{
    let newquiz
    window.addEventListener('message', (event) => {
        newquiz = new quiz(Qdata[0],Qdata[1],Qdata[2], event.data);
        newquiz.generate()
        return newquiz
    })
}