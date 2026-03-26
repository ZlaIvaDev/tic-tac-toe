
function Player(marker, color) {
    this.marker = marker;
    this.color = color;
}

const playerOne = new Player('X','red');
const playerTwo = new Player('O','blue');
/*const medal = document.createElement('p');
medal.textContent = '🥇';*/

const playerOneMedal = document.querySelector('.p1medal');
const playerTwoMedal = document.querySelector('.p2medal');

let gameState = 0;

function playGame() {
    if (gameState == 0) {
        gameState += 1;
        return playerOne.marker;
    } else {
        gameState -= 1;
        return playerTwo.marker;
    }
}

const btns = document.querySelectorAll('.game-container button');
btns.forEach(function(btn) {
    btn.addEventListener('click', (e) => {
        let mark = e.currentTarget.textContent = playGame();
        e.currentTarget.classList.add('clicked')
        let field = (e.currentTarget.className);
        let [a,b] = field.split("").map(Number);
        board[a][b] = mark;

        switchCheckWinner();
    });
})

let board = [
    [null,null,null],
    [null,null,null],
    [null,null,null]
];

function getName(name) {
    return name.textContent;
}
/*
we'll add medals in a later stage!
            playerTwoMedal.appendChild(medal)
    or
playerOneMedal.textContent = '🥇'
*/
function switchCheckWinner() {
    switch(true) {
        case (board[0][0] == 'O' && board[0][1] =='O' && board[0][2] == 'O'):
            console.log(`${getName(playerTwoName)} is the winner`)
            gameStateModal.classList.remove('hide')
            break;
        case (board[1][0] == 'O' && board[1][1] =='O' && board[1][2] == 'O'):
            console.log(`${getName(playerTwoName)} is the winner`)
            gameStateModal.classList.remove('hide')
            break;
        case (board[2][0] == 'O' && board[2][1] =='O' && board[2][2] == 'O'):
            console.log(`${getName(playerTwoName)} is the winner`)
            gameStateModal.classList.remove('hide')
            break;

        case (board[0][0] == 'X' && board[0][1] =='X' && board[0][2] == 'X'):
            console.log(`${getName(playerOneName)} is the winner`)
            gameStateModal.classList.remove('hide')
            break;
        case (board[1][0] == 'X' && board[1][1] =='X' && board[1][2] == 'X'):
            console.log(`${getName(playerOneName)} is the winner`)
            gameStateModal.classList.remove('hide')
            break;
        case (board[2][0] == 'X' && board[2][1] =='X' && board[2][2] == 'X'):
            console.log(`${getName(playerOneName)} is the winner`)
            gameStateModal.classList.remove('hide')
            break;

        case (board[0][0] == 'O' && board[1][0] =='O' && board[2][0] == 'O'):
            console.log(`${getName(playerTwoName)} is the winner`)
            gameStateModal.classList.remove('hide')
            break;
        case (board[0][1] == 'O' && board[1][1] =='O' && board[2][1] == 'O'):
            console.log(`${getName(playerTwoName)} is the winner`)
            gameStateModal.classList.remove('hide')
            break;
        case (board[0][2] == 'O' && board[1][2] =='O' && board[2][2] == 'O'):
            console.log(`${getName(playerTwoName)} is the winner`)
            gameStateModal.classList.remove('hide')
            break;

        case (board[0][0] == 'X' && board[1][0] =='X' && board[2][0] == 'X'):
            console.log(`${getName(playerOneName)} is the winner`)
            gameStateModal.classList.remove('hide')
            break;
        case (board[0][1] == 'X' && board[1][1] =='X' && board[2][1] == 'X'):
            console.log(`${getName(playerOneName)} is the winner`)
            gameStateModal.classList.remove('hide')
            break;
        case (board[0][2] == 'X' && board[1][2] =='X' && board[2][2] == 'X'):
            console.log(`${getName(playerOneName)} is the winner`)
            gameStateModal.classList.remove('hide')
            break;

        case (board[0][0] == 'X' && board[1][1] =='X' && board[2][2] == 'X'):
            console.log(`${getName(playerOneName)} is the winner`)
            gameStateModal.classList.remove('hide')
            break;
        case (board[0][2] == 'X' && board[1][1] =='X' && board[2][0] == 'X'):
            console.log(`${getName(playerOneName)} is the winner`)
            gameStateModal.classList.remove('hide')
            break;

        case (board[0][0] == 'O' && board[1][1] =='O' && board[2][2] == 'O'):
            console.log(`${getName(playerTwoName)} is the winner`)
            gameStateModal.classList.remove('hide')
            break;
        case (board[0][2] == 'O' && board[1][1] =='O' && board[2][0] == 'O'):
            console.log(`${getName(playerTwoName)} is the winner`)
            gameStateModal.classList.remove('hide')
            break;
        case (!board.flat().includes(null)):
            console.log('its a tie!')
            gameStateModal.classList.remove('hide')
            break;
    }
}
