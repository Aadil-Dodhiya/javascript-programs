// otp generator onload---------------------------------------------------------------------------------------------------------------------------------------------------


let msg = document.querySelector("#msg");

function refresh () {
    if(sessionStorage.getItem("visited") === null){
        sessionStorage.setItem("visited","true");
        msg.innerHTML = `refresh to get otp`
    }else{
        const gen = Math.floor(1000 + Math.random() * 9000);
        msg.innerHTML = gen;
        gen =null; 
        // <-   i think ye zaruri nahi hai 
    }
}
window.onload =  refresh;