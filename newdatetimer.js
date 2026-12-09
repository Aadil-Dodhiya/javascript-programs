// new date and timer--------------------------------------------------------------------------------------------------------------------------------------

let msg = document.getElementById("msg");
let btn = document.getElementById("btn");
let stop = document.getElementById("stop");
let start = document.getElementById("start");

function timer () {
    const date = new Date().toLocaleDateString();
    const time = new Date().toLocaleTimeString();
    msg.innerText = `date is : ${date} time is : ${time}`
}

let abc = setInterval(timer,1000)


function chalu () {
    abc = setInterval(timer,1000)
}

function stoop () {
    clearInterval(abc)
}

stop.addEventListener("click",stoop)
start.addEventListener("click",chalu)
btn.addEventListener("click",timer)