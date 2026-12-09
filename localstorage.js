// localstorage----------------------------------------------------------------------------------------------------------------------------------

let email = document.querySelector("#email");
let password = document.querySelector("#password");
let number = document.querySelector("#number");
let address = document.querySelector("#address");

let msg = document.querySelector("#msg")

let submit = document.querySelector("#submit");
let reset = document.querySelector("#reset");

let get = document.querySelector("#get");

function abc () {
    let a = {
        emaill : email.value,
        passwordd : password.value,
        numberr : number.value,
        addresss : address.value
    }
    let b = JSON.stringify(a)
    localStorage.setItem("userdata",b)
    msg.innerHTML = `data successfully saved`
}

submit.addEventListener("click",abc)

let d;

function bcc (e) {
    e.preventDefault()
    let b = localStorage.getItem("userdata")

    if(b){
    let c = JSON.parse(b);
    d = Object.entries(c)
    msg.innerHTML = `email is ${c.emaill} password is ${c.passwordd} number is ${c.numberr} address is ${c.addresss}`
    }else{
        msg.innerHTML = `There is no data in localstorage`
    }
    
}

get.addEventListener("click",bcc);