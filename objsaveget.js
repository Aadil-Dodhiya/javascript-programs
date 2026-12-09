// obj save remove get removeall ------------------------------------------------------------------------------------------------------------------------------

let save = document.querySelector("#savebtn");
let get = document.querySelector("#getbtn");
let remove = document.querySelector("#removebtn");
let removeall = document.querySelector("#removeall");
let msg = document.querySelector("#msg");

let obj = {
    name : 'Aadil',
    age : 21
}



function objsave (){
    let a = JSON.stringify(obj);
    localStorage.setItem("userdata",a);
    msg.innerHTML = "Data Saved";
}
save.addEventListener("click",objsave);

function objget () {
    let b = localStorage.getItem("userdata");

    if(b){
        let c = JSON.parse(b);
        msg.innerHTML = `name is ${c.name} and age is ${c.age}`;
    }else{
        msg.innerHTML = `No data found in localstorage`
    }
}

get.addEventListener("click",objget);

function removedata () {

    localStorage.removeItem("userdata")
    msg.innerHTML = `Item is Removed`
}
remove.addEventListener("click",removedata);

function removealldata () {
    localStorage.clear();
    msg.innerHTML = `all data was in local storage is cleared`
}
removeall.addEventListener("click",removealldata);


// practice of methods-----------------------------------------------------------------------------------------------------------------------------------------

// let msg = document.querySelector("#msg")
// let get = document.querySelector("#getbtn");

// let obj = {
//     name : 'Aadil',
//     number : '87787878887',
//     email : 'abcd@gmail.com',
//     pass  : '123abcd'
// }
// console.log(Object.values(obj));
// console.log(Object.keys(obj));
// console.log(Object.entries(obj));

// let a;

// function objget (){
//     a = Object.entries(obj);
//     msg.innerHTML = a;
// }
// get.addEventListener("click",objget)