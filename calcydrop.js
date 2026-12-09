// calcy dropdown-------------------------------------------------------------------------------------------------------------------------

let num1 =  document.getElementById("num1");
let num2 =  document.getElementById("num2");

let plus = document.getElementById("plu");
let min = document.getElementById("min");
let mul = document.getElementById("mul");
let mod = document.getElementById("mod");
let div = document.getElementById("div")

let doo = document.getElementById("do");
let res = document.getElementById("res");

let calcy = document.getElementById("calcy")

let final;

function mull () {
    
    if(calcy.value === '*'){
    final = Number(num1.value) * Number(num2.value)
    console.log(final)
    res.innerHTML = final
    final = null
    num1.value = "";
    num2.value = "";

    }else if(calcy.value === '/'){

    final = Number(num1.value) / Number(num2.value)
    console.log(final)
    res.innerHTML = final
    final = null
    num1.value = "";
    num2.value = "";

    }else if(calcy.value === '+'){

    final = Number(num1.value) + Number(num2.value)
    console.log(final)
    res.innerHTML = final
    final = null
    num1.value = "";
    num2.value = "";

    }else if(calcy.value === '-'){

    final = Number(num1.value) - Number(num2.value)
    console.log(final)
    res.innerHTML = final
    final = null
    num1.value = "";
    num2.value = "";

    }else if(calcy.value === '%'){

    final = Number(num1.value) % Number(num2.value)
    console.log(final)
    res.innerHTML = final
    final = null
    num1.value = "";
    num2.value = "";
    }else {
        console.log("some err");
        
    }
    
}

doo.addEventListener("click",mull)
