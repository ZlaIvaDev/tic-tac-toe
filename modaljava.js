/*export { playerOneName, playerTwoName };*/

const modal = document.getElementById('modal');

const playerOneName = document.querySelector('.p1');
const playerTwoName = document.querySelector('.p2');

const getP1name = document.querySelector('.pone');
const getp2name = document.querySelector('.ptwo');

const submitBtn = document.getElementById('submit');

submitBtn.addEventListener('click', () => {
    playerOneName.textContent = getP1name.value;
    playerTwoName.textContent = getp2name.value;
    console.log(`player one is ${playerOneName.textContent}, player two is ${playerTwoName.textContent}`)
    modal.classList.add('hide');
})

const resetbtn = document.getElementById('reset-btn');
const gameStateModal = document.getElementById('winner-modal');
resetbtn.addEventListener('click', () => {
    
    btns.forEach((btn) => {
        btn.classList.remove('clicked')
        btn.textContent = '';
    })
    for(i=0;i<board.length;i++) {
        board[i] = [null,null,null]; /* drugi neki loop */
    }
    /*btns.classList.remove('clicked'),*/

    gameStateModal.classList.add('hide');
    gameState = 0;
});

