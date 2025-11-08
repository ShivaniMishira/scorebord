let leadEl = document.getElementById("lead")
let scoreA = document.getElementById("score-A")
let scoreB = document.getElementById("score-B")
let countA = 0
let countB = 0

function teamA1(){
    countA += 1
    scoreA.textContent = countA
}

function teamA2(){
    countA += 2
    scoreA.textContent = countA
}

function teamA3(){
    countA += 3
    scoreA.textContent = countA
}
function teamB1(){
    countB += 1
    scoreB.textContent = countB
}

function teamB2(){
    countB += 2
    scoreB.textContent = countB
}

function teamB3(){
    countB += 3
    scoreB.textContent = countB
}

function reset (){
    scoreA.textContent = 0
    countA = 0
    scoreB.textContent = 0
    countB = 0
}
