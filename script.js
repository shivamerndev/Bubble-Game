// function MakeBubblesArray(){

// let bubblecodesaver = []; 
// for (let i = 1; i <= 35; i++) {
//     bubblecodesaver.push(`<div class="bubble">5</div>`);
// }
// document.querySelector(".downchild").innerHTML = bubblecodesaver.join("");
// }

function MakeBubbles() {
    let bubblecodesaver = "";

    for (let i = 1; i <= 84; i++) {
        let rn = Math.floor(Math.random() * 10)
        bubblecodesaver += `<div class="bubble">${rn}</div>`
    }
    document.querySelector(".downchild").innerHTML = bubblecodesaver;
}

MakeBubbles();


function RunTimer(){

let timer = 60;
let SetTimer = setInterval(function () {
    if(timer>0){
        timer = timer-1;
    }else{
        clearInterval(SetTimer)
        document.querySelector(".downchild").innerHTML = `<h1>GAME OVER</h1>
        <p>Your score is : ${score}</p>`
    }
    document.querySelector(".t").textContent = timer;
}, 1000)
}

RunTimer();


function HitNumber() {
    Rn = Math.floor(Math.random() * 10)
    hit = document.querySelector(".h").textContent = Rn

    document.querySelector(".downchild").addEventListener("click", function (detail) {
      let clickednum = Number(detail.target.textContent)
      if(clickednum === hit){
          MakeBubbles();
          HitNumber();
          IncreaseScore();

      }
    })
}

HitNumber();


var score = 0;
function IncreaseScore(){
score += 10;

document.querySelector(".s").textContent = score;

}
//mobile ke liye responsive karna hai.
