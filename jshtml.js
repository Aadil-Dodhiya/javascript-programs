let home = document.querySelector('#window');
let start = document.querySelector('#btnstart');
let stoop = document.querySelector('#btnstop');

let color;
const randomcolor = () => {
    color ='#';
    let hex = '0123456789ABCDEF';
    for(let i = 0; i<6; i++ ){
        color += hex[Math.floor(Math.random() * 16)]
    }
    return color
}

let intid;
let changeecolor;

function changecolor (){
    
    function changeecolor ()  {
        document.body.style.backgroundColor = randomcolor();
    }

    if(!intid){
        intid = setInterval(changeecolor,1000);
    }
}

function stopcolor (){
    clearInterval(intid)
    intid = null;
}

start.addEventListener('click',changecolor)

stoop.addEventListener('click',stopcolor)
