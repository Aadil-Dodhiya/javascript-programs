//  prompt for sum -----------------------------------------------------------------------------------------

const btn = document.querySelector('#btn');
function demo3 (){

    var aa;
    var bb;

    while(true){
    var a = (prompt("Enter Num"))
    if(a === null || isNaN(a) || a.trim() === ""){
        alert("enter valid num");
    }else{
        aa = parseFloat(a)
        break;
    }
}

    while(true){
        var b = (prompt("Enter Num 2"))
    if(b === null || isNaN(b) || b.trim() === "" ){
        alert("enter valid num");
    }else{
        bb = parseFloat(b);
        break;
    }
    }

    var c = Number((aa+bb).toFixed(2))
    alert("Sum is : "+c + " Thank you")
    }

    btn.addEventListener("click",demo3);