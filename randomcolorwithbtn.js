// random color with btn ---------------------------------------------------------------------------------------------------------------------------------


let start = document.getElementById("start");
let stop = document.getElementById("stop");

let color;
let hex = "0123456789ABCDEF";
let abc;


function chalu () {
    color = "#"
    for(let i = 0; i < 6; i++){
        color += hex[Math.floor(Math.random() * 16)]
    }
    return color;
}

function startt () {
    
    function shuru () {
        document.body.style.backgroundColor = chalu();
    }
    if(!abc){
        abc = setInterval(shuru,1000)
    }
}

start.addEventListener("click",startt)

function ubho () {
    clearInterval(abc);
    abc = null;
}

stop.addEventListener("click",ubho);