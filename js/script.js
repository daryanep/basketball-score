let team1Score = 0
let team2Score = 0

let team1El = document.getElementById("team1-el")
let team2El = document.getElementById("team2-el")

// TEAM 1


function add1Team1() {
    team1Score = team1Score + 1
    team1El.textContent = team1Score
    return team1Score
}

function add2Team1() {
    team1Score = team1Score + 2
    team1El.textContent = team1Score
    return team1Score
}

function add3Team1() {
    team1Score = team1Score + 3
    team1El.textContent = team1Score
    return team1Score
}


// TEAM 2


function add1Team2() {
    team2Score = team2Score + 1
    team2El.textContent = team2Score
    return team2Score
}

function add2Team2() {
    team2Score = team2Score + 2
    team2El.textContent = team2Score
    return team2Score
}

function add3Team2() {
    team2Score = team2Score + 3
    team2El.textContent = team2Score
    return team2Score
}


// RESET

function reset() {
    team1Score = 0
    team2Score = 0

    team1El.textContent = team1Score
    team2El.textContent = team2Score
}