

let players = true;


let buttons = document.querySelectorAll('.btn');
// console.lop(buttons)
let resultt = document.getElementById('res');

let fromloop = Array.from(buttons);
// console.log(fromloop)

fromloop.forEach((e) =>{
    e.addEventListener('click', () =>{
        // console.log(e)
        if(players){
            e.innerText = 'X'
            players = false;
            move ++;
            e.disabled = true;
        }
        else{
            e.innerText = 'O'
            players = true;
            move ++;
            e.disabled = true;
        }
        checkwin()
    })
})

const winning = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
];

let move = 0;

function checkwin(){
    let draw = true;

    winning.forEach((r) => {
        let [a, b, c] = r;

        let w1 = buttons[a].innerText;
        let w2 = buttons[b].innerText;
        let w3 = buttons[c].innerText;

        if (w1 && w1 === w2 && w1 === w3){
            resultt.innerHTML = `${w1} has won`;
            buttonArray.forEach((f) => {
                f.disabled = true;
                draw = false;
            });
        }
        
      });
      if (draw && move === 9){
        resultt.innerHTML = 'draw';
      }
}

function restart(){
    fromloop.forEach((s) =>{
        s.innerHTML = '';
        s.disabled = false;
    })
    resultt.innerHTML = '';
    move = 0;
    players = true;
}


