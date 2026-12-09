// rgb color-------------------------------------------------------------------------------------------------------------------------------------


let red = document.getElementById("red")
let green = document.getElementById("green")
let blue = document.getElementById("blue");
let msg = document.getElementById("msg");

let final;

function updatecolor () {
    const r = red.value
    const g = green.value
    const b = blue.value

    const rgbcolor= `rgb(${r},${g},${b})`
    console.log(rgbcolor)

    document.body.style.backgroundColor = rgbcolor;
}

red.addEventListener("input",updatecolor)
green.addEventListener("input",updatecolor)
blue.addEventListener("input",updatecolor)