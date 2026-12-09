// auto counter------------------------------------------------------------------------------------------------------------------------------------------------


let start = document.querySelector("#start");
let stop = document.querySelector("#stop");
let pause = document.querySelector("#pause");
let msg = document.querySelector("#msg");

i = 0;
msg.innerHTML = `value is ${i}`

let shanti = null;

function chalo () {

    if(shanti !== null || i == 10) return;

    shanti = setInterval(() => {
        i += 1;
        msg.innerHTML = `value is ${i}`
        if(i == 10){
            clearInterval(shanti);
            shanti = null;
        }

    },1000)
}

start.addEventListener("click",chalo);

function ubhore () {
    clearInterval(shanti)
    shanti = null;
    msg.innerHTML = ` value is ${i}`
}

pause.addEventListener("click",ubhore);

function khatam () {
    clearInterval(shanti)
    shanti = null;
    i = 0;
    msg.innerHTML = `value is ${i}`
}

stop.addEventListener("click",khatam)