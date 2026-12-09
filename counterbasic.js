
let inc = document.querySelector("#increment");
let dec = document.querySelector("#decrement");
let msg = document.querySelector("#msg");

let i = 0;
msg.innerHTML = `${i}`

function incree () {
    if(i < 10){
        i += 1;
    msg.innerHTML = `value is ${i}`
    }
}
inc.addEventListener("click",incree)

function decree () {
    if (i > 0){
        i -= 1;
        msg.innerHTML = `value is ${i}`
    }
    
}
dec.addEventListener("click",decree)