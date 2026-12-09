// js validation---------------------------------------------------------------------------------------------------------------------------------------

let in1 = document.getElementById("in1")
let in2 = document.getElementById("in2");
let msg =  document.getElementById("msg");
let btn = document.getElementById("btn");
let male = document.getElementById("male");
let female = document.getElementById("female");
let cricket = document.getElementById("cricket");
let coding = document.getElementById("coding");


function onsubmit () {
    if(in1.value == "" || in1 == null){
        alert("Enter some value")
        return;
    }else if (isNaN(in2.value) || in2.value.length < 9){
        alert("Enter only numbers in input2 and wrote min 10 digits")
        return;
    }else if(male.checked == false && female.checked == false ){
        alert("please select gender")
        return;
    }else if(cricket.checked == false && coding.checked == false){
        alert("please select hobby")
        return;
    }

    let gender = male.checked ? "male" : "female";
    let hobbies = []
    if(cricket.checked) hobbies.push("cricket");
    if(coding.checked) hobbies.push("coding");

    msg.innerHTML = `text is ${in1.value} number is ${in2.value} gender is ${gender} and hobby is ${hobbies.join(" & ")}`

}

btn.addEventListener("click",onsubmit)