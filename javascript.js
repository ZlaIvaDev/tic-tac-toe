const btn = document.querySelectorAll('button')


function player_one() {
    btn.forEach(function (button) {
    button.addEventListener('click', (e) => {
        e.target.textContent = 'X';
        e.target.disabled = true;
        player_two()
    })
});

}

function player_two() {
    btn.forEach(function (button) {
    button.addEventListener('click', (e) => {
        e.target.textContent = 'O';
        e.target.disabled = true;
        player_one()
    })
});

}

function check_game() {
    arguments
}

function play_game() {
    arguments
}


const board = [
    ['x','x','x'], /* row one */
    ['4','5','6'], /* row two */
    ['7','8','9'], /* row three */
];


/* nice try but it doesnt work that way lol */
function check_winner() {
    board.forEach(function (arr) {
        for(let i = 0; i < arr.length;i++) {
            if (arr[i][0] =='x' && arr[i][1]=='x' && arr[i][2]=='x') {
                console.log('x is the winner')
            } else if (arr[i][0] =='o' && arr[i][1]=='o' && arr[i][2]=='o') {
                console.log('o is the winner!')
            } else {
                console.log('noone wins! o_x')
            }
        }
    }

)}
player_one()
