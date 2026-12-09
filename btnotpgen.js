//  otp generator btn---------------------------------------------------------------------------------------------------------------------------------------------------------


let msg = document.querySelector("#msg");
let btn = document.querySelector("#btn");

function getotp () {
    const gen = Math.floor(1000 + Math.random() * 9000)
    msg.innerHTML = `${gen}`
    
}

btn.addEventListener("click",getotp)