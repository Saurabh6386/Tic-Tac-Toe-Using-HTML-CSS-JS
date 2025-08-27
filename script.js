let box = document.querySelectorAll(".box");

let resetbtn = document.querySelector(".reset");

let winnerdisplay = document.querySelector(".winner");

let ifwins = false;

let win = (x) => {
    ifwins = true;
    winnerdisplay.innerText = `Congratulation ${x} Wins`;
}

let turn = true;
let count = 0;

box.forEach((ele) => {
    ele.addEventListener("click", () => {
        count++;
        if (turn) {
            ele.innerText = "O";
            turn = false;
            ele.disabled = true;
        } else {
            ele.innerText = "X";
            turn = true;
            ele.disabled = true;
        }
        winner();
        if (count == 9 && ifwins == false) {
            winnerdisplay.innerText = `Draw Nobody Wins`;
        }
    })
})

/*
0  1  2
3  4  5
6  7  8
*/

const winningpattern = [
    [0, 1, 2],
    [0, 4, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8],
];

const winner = () => {
    for (let pattern of winningpattern) {

        let first = box[pattern[0]].innerText;
        let second = box[pattern[1]].innerText;
        let third = box[pattern[2]].innerText;

        if (first != "" && second != "" && third != "") {
            if (first == second && second == third) {

                box.forEach((e) => {
                    e.disabled = true;
                })
                win(first);

            }
        }
    }
}


resetbtn.addEventListener("click", () => {
    turn = true;
    box.forEach((b) => {
        b.disabled = false;
        b.innerText = "";
        winnerdisplay.innerText = "";
    })
})

