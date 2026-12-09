// calcy -----------------------------------------------------------------------------------------------------------------------------------------

let num1 =  document.getElementById("num1");
let num2 =  document.getElementById("num2");

let plus = document.getElementById("plu");
let min = document.getElementById("min");
let mul = document.getElementById("mul");
let mod = document.getElementById("mod");
let div = document.getElementById("dev");


let res = document.getElementById("res");

let final;
function mull () {
    final = parseInt(num1.value) * parseInt(num2.value)
    res.innerHTML = final
    final = null
    num1.value = "";
    num2.value = "";
    
}
mul.addEventListener("click",mull)

function divv () {
    final = parseInt(num1.value) / parseInt(num2.value)
    res.innerHTML = final
    final = null
    num1.value = "";
    num2.value = "";

}
div.addEventListener("click",divv)

function pluu () {
    final = parseInt(num1.value) + parseInt(num2.value)
    res.innerHTML = final;
    final = null
    num1.value = "";
    num2.value = "";
    
}
plu.addEventListener("click",pluu)

function minn () {
    final = parseInt(num1.value) - parseInt(num2.value)
    res.innerHTML = final;
    final = null
    num1.value = "";
    num2.value = "";
    
}

min.addEventListener("click",minn)

function modd () {
    final = parseInt(num1.value) % parseInt(num2.value)
    res.innerHTML = final;
    final = null;
    num1.value = "";
    num2.value = "";
    
}
mod.addEventListener("click",modd)