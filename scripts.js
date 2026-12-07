function LoadPage(element, newsource)
    {
        document.getElementById(element).src = newsource;
    }
    
class quiz
{
    constructor()
    {
        this.output = [location.pathname.split("/").pop(),[]];
        window.parent.postMessage({type: "quizdatarequest", data: this.output[0]},"*");
        console.log("quiz data request sent");

        window.addEventListener('message', (event) => {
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
            }})
        window.addEventListener('message', (event) => {
            if(event.data.type == "quizmemory"){
                console.log(event.data.data)
                this.output = event.data.data[0];
                this.lastanswer = event.data.data[1]
                this.graficsHandler(this.output[1][this.currentqustion]);
            }
        })
        this.quizplacer = document.getElementById("quizgoeshere");
        //document.getElementById("testp").innerHTML = "test";
        console.log("quiz setup complete")
    }
    generate()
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

        const flowerdiv = document.createElement("div");
        flowerdiv.style.flex = "1";
        flowerdiv.style.alignContent = "center"
        flowerdiv.style.border = "outset";

        const flower = document.createElement("iframe");
        flower.id = "flowerframe"
        flower.style.height = '146.7966mm';
        flower.style.width = '78.194328mm';
        flower.src = "../blomma.svg";
        flowerdiv.appendChild(flower);


        flowerdiv.appendChild(flower);
    
        row.append(butonspace, qustionExpspace, flowerdiv);
        this.qustionspace.appendChild(row);

        document.getElementById("qustionspace").height;
        
        const p = document.createElement("p");
        p.textContent = this.answerDesc[this.currentqustion];
        p.id="ADescP";
        p.style.alignSelf = "center"
        qustionExpspace.appendChild(p);

        p.style.display = "none";
        
    
        for (const answer of this.answerOptions[this.currentqustion]){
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
    answerHandler(answer)
    {
        if (answer == this.rightAnswers[this.currentqustion]){
           // console.log("right!", this.currentqustion);
            this.output[1][this.currentqustion] = 1;
            corect();
        }   

        else{
           // console.log("wrong!", this.currentqustion);
            this.output[1][this.currentqustion] = 0;
            wrong()
        }
        this.graficsHandler(answer);
        this.resultMessanger();

    }
    resultMessanger(){window.parent.postMessage({type: "results", data: [this.output,this.lastanswer]},"*");}

    graficsHandler(answer = "-1")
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
    createElements()
    {   
        const quizUI = document.createElement("div");
        const qustionspace = document.createElement("div")
        quizUI.style.border = "outset";;
        this.quizplacer.appendChild(quizUI);
        quizUI.appendChild(qustionspace)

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
        return qustionspace
        
    }
    /*maybe send N of questions*/ 
    /*blomman får en delta +-1 i method call*/ 
}

class Footer extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `    
            <footer class="sidfot"> 
                <div class="contents">
                <a class="logo">InfoHållbar AB</a>
                  <div class="subjects">
                      <a href="index.html">Home</a>
                      <a href="atervinning.html">Återvinning</a>
                      <a href="mat.html">Mat</a>
                      <a href="krig.html">Krig</a>
                      <a href="ecokontrol.html">Ekologisk kontroll</a>
                      <a href="jamstallda_arbetsvillkor.html">Jämställda arbetsvillkor</a>
                      <a href="quiz.html">Göra quiz</a>
                  </div>
                </div>
                <div class="company">
                  © 2026 InfoHållbar AB · info@hallbar.se
                </div>         
            </footer>     
        `;
    }
}

function fileopenreplace(){
    if (window.self === window.top) {
    window.location.replace('index.html');
  }
}


    
     startStemScale = 0.4;
     startStemTransform = 20;
     points = 0.0;
     answers = 0;
     questions = 10;
     stemID = NaN;

function flowerINIT(){
}


function animateGrow(end) {
    
    
    const flowerframe = document.getElementById('flowerframe');
    plant = flowerframe.contentWindow.getElementById("plant");
    petals_small = flowerframe.contentWindow.getElementById("petals_small").children;
    petals_big = flowerframe.contentWindow.getElementById("petals_big").children;
   points += 0.001
   const s = startStemScale + (1-startStemScale)*points;
   const t = startStemTransform -((startStemTransform)*points);
   plant.setAttribute(
      "transform", 
      "translate(0, " + t.toString() + "), scale("+ s.toString() + ", " + s.toString() + ")"
   );

   if (points > 0.5) {
      document.getElementById("leaves").setAttribute("visibility", "visible");
      document.getElementById("leaf_big_bottom").transform.baseVal.getItem(1).setScale(points*2-1, points*2-1);
      document.getElementById("leaf_small").transform.baseVal.getItem(1).setScale(points*2-1, points*2-1);
      document.getElementById("leaf_big_top").transform.baseVal.getItem(1).setScale(points*2-1, points*2-1);
   };
   if (points > 0.67) {
      document.getElementById("flowers").setAttribute("visibility", "visible");
      document.getElementById("bud_big").transform.baseVal.getItem(1).setScale(points*3-2, points*3-2);
      document.getElementById("bud_small").transform.baseVal.getItem(1).setScale(points*3-2, points*3-2);
      for (const petal of petals_small) {
         petal.transform.baseVal.getItem(1).setScale(points*3-2, points*3-2);
      }
      for (const petal of petals_big) {
         petal.transform.baseVal.getItem(1).setScale(points*3-2, points*3-2);
      }
   }
   if (points > end) {
      window.clearInterval(stemID);
      stemID = false;
   };
}


function animateWither(end) {
   points -= 0.001
   const s = startStemScale + (1-startStemScale)*points;
   const t = startStemTransform -((startStemTransform)*points);
   plant.setAttribute(
      "transform", 
      "translate(0, " + t.toString() + "), scale("+ s.toString() + ", " + s.toString() + ")"
   );
    
   if (points < end) {
      window.clearInterval(stemID);
      stemID = false;
   };
}

function corect() {
    console.log("right!", this.currentqustion);
    ++answers;
    if (answers <= questions) {
        stemID = setInterval(animateGrow, 5, (points + 1/questions));
    }
}
function wrong() {
    console.log("wrong!", this.currentqustion);
   ++answers;
   if (answers <= questions) {
      stemID = setInterval(animateWither, 5, (points - 0.2/questions));
   }
   if (points > 0.5) {
      if (Math.random() > 0.5) {
         dropLeaf(document.getElementById("leaf_big_bottom"))
      } else if (Math.random() > 0.5) {
         dropLeaf(document.getElementById("leaf_small"))
      } else if (Math.random() > 0.5) {
         dropLeaf(document.getElementById("leaf_big_top"))
      };
   }
}


/*