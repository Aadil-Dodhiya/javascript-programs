// login page--------------------------------------------------------------------------------------------------------------------------------------

let email = document.querySelector("#email");
let password = document.querySelector("#password");
let number = document.querySelector("#number");
let address = document.querySelector("#address");

let msg = document.querySelector("#msg")

let submit = document.querySelector("#submit");
let reset = document.querySelector("#reset");

let get = document.querySelector("#get");

let setagainn = document.querySelector("#setagain")

let b;

function abc (e) {
    e.preventDefault()
    let a = {
        emaill : email.value,
        passwordd : password.value,
        numberr : number.value,
        addresss : address.value
    }
    b = JSON.stringify(a)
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
    if(c.emaill == email.value && c.passwordd == password.value && c.numberr == number.value && c.addresss == address.value){
        window.open("loginpage.html","_blank")
    }
    }else{
        msg.innerHTML = `There is no data in localstorage`
    } 
}

get.addEventListener("click",bcc);


// edit localstorage and stored it--------------------------------------------------------------------------------------------------------------------------------------


//     function bcc (e) {
//     e.preventDefault()
//     let b = localStorage.getItem("userdata")

//     if(b){
//     let c = JSON.parse(b);
//     email.value = c.emaill;
//     password.value = c.passwordd;
//     number.value = c.numberr;
//     address.value = c.addresss;
    
//     }else{
//         msg.innerHTML = `There is no data in localstorage`
//     } 
// }

// get.addEventListener("click",bcc);

// function setagain (e) {
//     e.preventDefault()

//     let setobj = {
//     emaill : email.value,
//     passwordd : password.value,
//     numberr : number.value,
//     addresss : address.value
// }

//     localStorage.setItem("userdata",JSON.stringify(setobj))
//     msg.innerHTML = `data is updated`
// }

// setagainn.addEventListener("click",setagain)