function LoadPage(element, newsource)//switched iframe to new one
    {
        document.getElementById(element).src = newsource;
    }
    
function reportHeight() {//reports iframe wanted length
    const height = document.documentElement.scrollHeight;
    parent.postMessage({ type: "iframe-height", height }, "*");
}

class quiz
{
    constructor()
    {
        //comstructs the variables
        this.output = [location.pathname.split("/").pop(),[]]; //file the class exists in
        window.parent.postMessage({type: "quizdatarequest", data: this.output[0]},"*");//sends message with name of current file
        console.log("quiz data request sent");

        window.addEventListener('message', (event) => {//listens for quiz data from index
            if(event.data.type == "quizdata"){
                console.log("quiz data recieved");
                console.log(event.data.data);
                this.questions = event.data.data[0];
                this.answerOptions = event.data.data[1];
                this.rightAnswers = event.data.data[2];
                this.answerDesc = event.data.data[3];
                this.lastanswer = new Array(this.questions.length).fill(-1);
                
                if((this.questions.length !== this.answerOptions.length || 
                    this.answerOptions.length !== this.rightAnswers.length)){
                    console.log("qustion data error", pagename);
                }

                this.qustionspace = this.createElements();
                this.qustionspace.id = "qustionspace";
                
                this.currentqustion = 0;
                this.generate();
                window.parent.postMessage({type: "totaQreq"}, "*")
                window.addEventListener('message', (event) => {//lisnar för total antal fragor from index. och castar den vidare till flower
                    if(event.data.type == "totalQforflower"){
                    this.totalQlength = event.data.data;
                    console.log(this.totalQlength)}})

            }})
        window.addEventListener('message', (event) => {//listens for quiz memory data
            if(event.data.type == "quizmemory"){
                console.log(event.data.data)
                this.output = event.data.data[0];
                this.lastanswer = event.data.data[1] ?? new Array(this.questions.length).fill(-1);
                this.graficsHandler(this.output[1][this.currentqustion]);

            }})
        window.addEventListener('message', (event) => {//lisnar för memory from index. och castar den vidare till flower
            if(event.data.type == "flowerMemory"){this.flower.contentWindow.postMessage({type: "flowerMemory", data: event.data.data}, "*");}})
        

        this.quizplacer = document.getElementById("quizgoeshere");
        //document.getElementById("testp").innerHTML = "test";
        
        console.log("quiz setup complete")
    }
    generate()//creates qustions, qustion answer buttons and
    {
        //console.log("quiz created");
        //console.log(this.currentqustion,this.output[0]);
        //console.log(this.output[1]);
        this.qustionspace.innerHTML = "";   
        const q = document.createElement("p");
        q.textContent = this.questions[this.currentqustion];
        q.className="quizQ"
        this.qustionspace.appendChild(q);

        //this.qustionspace.style.border = "outset";

        const row = document.createElement("div");
        row.style.display = "flex";
        const butonspace = document.createElement("div");
        butonspace.style.flex = "1";
        butonspace.style.border = "outset";

        const qustionExpspace = document.createElement("div");
        qustionExpspace.style.flex = "1";
        qustionExpspace.style.alignContent = "center"
        qustionExpspace.style.border = "outset";
    
        row.append(butonspace, qustionExpspace);
        this.qustionspace.appendChild(row);

        document.getElementById("qustionspace").height;
        
        const p = document.createElement("p");//creates qustion
        p.textContent = this.answerDesc[this.currentqustion];
        p.id="ADescP";
        p.style.alignSelf = "center"
        qustionExpspace.appendChild(p);

        p.style.display = "none";
        
    
        for (const answer of this.answerOptions[this.currentqustion]){//answer buttons
            const div = document.createElement("div");
            div.className="answerButtonDiv"
            butonspace.appendChild(div);
            const button = document.createElement("button");
            button.textContent = answer;
            button.className="quizanswerbutton"
            button.addEventListener("click", () => {this.answerHandler(answer)});

            div.appendChild(button);    
        }
        if(this.output[1][this.currentqustion] == 1 || 
           this.output[1][this.currentqustion] == 0){
            this.graficsHandler(this.lastanswer[this.currentqustion]);
        }
        if(this.output[1][this.currentqustion]){this.graficsHandler(this.output[1][this.currentqustion]);}
        console.log("this.output", this.output[1][this.currentqustion]);
    }
    answerHandler(answer)//handles what happens after quiz answer is given
    {
        if (answer == this.rightAnswers[this.currentqustion]){
           // console.log("right!", this.currentqustion);
            this.output[1][this.currentqustion] = 1;
            this.flower.contentWindow.postMessage({type: "flowerresult", data: 1}, "*")}   

        else{
           // console.log("wrong!", this.currentqustion);
            this.output[1][this.currentqustion] = 0;
            this.flower.contentWindow.postMessage({type: "flowerresult", data: 0}, "*")}
        this.graficsHandler(answer);
        this.resultMessanger();

    }
    resultMessanger(){window.parent.postMessage({type: "results", data: [this.output,this.lastanswer]},"*");}
    //

    graficsHandler(answer = "-1")//handles color, colors answer options green/red after answer, and changes the color of clicked button to a darker one
    {
        if(answer != "-1")
        {
            const optionBtns = Array.from(document.getElementsByClassName("quizanswerbutton"));
            for(const button of optionBtns)
            {
                if(button.textContent == this.rightAnswers[this.currentqustion])
                {
                    button.parentElement.style.backgroundColor = "green";
                }
                else
                {
                    button.parentElement.style.backgroundColor = "red";
                }
                if(button.textContent == answer ||
                   this.lastanswer[this.currentqustion] == button.textContent)
                {
                    button.style.backgroundColor = "#275e36";
                    this.lastanswer[this.currentqustion] = button.textContent;
                }
            }
            document.getElementById("ADescP").style.display = "block";
        }
    }
    createElements() //creates  elemets that only need to be defined on page load, like back and fourth buttons and returns the div qustions go in
    {   
        const quizUI = document.createElement("div");
        const qustionspace = document.createElement("div")
        
        this.quizplacer.style.display = "flex";

        quizUI.style.border = "outset";
        quizUI.style.flexGrow = "1";

        this.quizplacer.appendChild(quizUI);
        quizUI.appendChild(qustionspace);

        const row = document.createElement("div");
        row.style.display = "flex";

        const quiznav = document.createElement("div");
        quiznav.style.flex = "3";
        const quizclear = document.createElement("div");
        quizclear.style.flex = "1";
        quizclear.style.textAlign = "right";
        row.append(quiznav, quizclear);
        quizUI.appendChild(row);

        const buttonL = document.createElement("button");
        buttonL.textContent = "previous qustion";
        buttonL.className="quizUIbutton"
        buttonL.addEventListener("click", () => {if (this.currentqustion > 0) this.currentqustion--,
                                                 this.generate()});
        quiznav.appendChild(buttonL)
        
        const buttonR = document.createElement("button");
        buttonR.textContent = "next qustion";
        buttonR.className="quizUIbutton"
        buttonR.addEventListener("click", () => {if (this.currentqustion < this.questions.length-1)this.currentqustion++,
                                                 this.generate()});
        quiznav.appendChild(buttonR)

        const BTNclear = document.createElement("button");
        BTNclear.textContent = "Clean quiz";
        BTNclear.className="quizUIbutton";
        BTNclear.addEventListener("click", () => {this.output[1] = [], this.generate(), this.resultMessanger()});
        quizclear.appendChild(BTNclear)

        window.addEventListener('message', (event) => {//answers total q req with total qustion amount
            if(event.data.type == "flowerQreq"){
            this.flower.contentWindow.postMessage({type: "totalQforflower", data: this.totalQlength}, "*")//sends total q number to flower
            console.log("flower qustion amount:", event.data.data)
        }})

        const flowerdiv = document.createElement("div");
        flowerdiv.style.alignContent = "center"
        flowerdiv.style.border = "outset";
        
        this.flower = document.createElement("iframe");
        this.flower.id = "flowerframe"
        this.flower.style.height = '155mm';
        this.flower.style.width = '85mm';
        this.flower.src = "../blomma.html";
        flowerdiv.appendChild(this.flower);
        
        flowerdiv.style.flexShrink = "1"


        flowerdiv.appendChild(this.flower);
        this.quizplacer.appendChild(flowerdiv)
        

        
        return qustionspace
        
    }
    
}

function fileopenreplace(){//opens index if another file was opened in file explorer
    if (window.self === window.top) {
    window.location.replace('index.html');
  }
}