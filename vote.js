// vote -------------------------------------------------------------------------------------------------------

const btn = document.querySelector('#btn');
let a;
function vote () {
    while(true){
        let rawa = prompt("Enter Your age (1 to 120)");
        let age = Number(rawa)
        if(rawa.toString().trim() !== "" && Number.isInteger(age) && age > 0 && !isNaN(rawa)){
                if(age > 18 && age < 72){
                    alert("You are eligible for vote")
                    break;
                }else{
                    alert("You are Not Eligible for Vote")
                    break;
                }
            }else{
                alert("Please Enter Valid Age number (1 to 120)");
            }
    }
    }

btn.addEventListener("click",vote);