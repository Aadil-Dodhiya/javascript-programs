// ATM PIN ------------------------------------------------------------------------------------------------------

let input = document.querySelector("#input");
let btn = document.querySelector("#btn");
let msg = document.querySelector("#msg")

let pass =12345;
let attempts = 0;


// pin with while-loop-----------------------------------------------------------------------------------------------------

function prop () {
    d = true;
    while(d){
        let ab = prompt("enter pass");
        if(Number(ab) === pass){
            alert("YOU HAVE LOGGED IN")
            break;
        }else{
            attempts++;
            if(attempts >= 3){
                alert("Your account has ben Locked for 3 Hours")
                btn.disabled = true
                d = false;
            }else{
                alert("wrong password", 3 - attempts);
            }
        }
    }
}
btn.addEventListener("click",prop)

// pass with if ---------------------------------------------------------------------------------------------------------

// function password (){
//     if(Number(input.value) === pass){
//         msg.innerHTML = "You Have Logged in"
//         input.value = "";
//         attempts = 0;
//     }else{
//         attempts++;
//         input.value = "";

//         if(attempts >= 3){
//             btn.disabled = true;
//             input.disabled = true;
//             msg.innerHTML = "your acount has been locked for 3 hous";
//         }else{
//             alert("wrong Password! Attempts left: " + (3-attempts));
//         }
//     }
// }

// btn.addEventListener("click",password)