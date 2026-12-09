// obj loop access-----------------------------------------------------------------------------------------------------------------------------------

let msg = document.getElementById("msg");
let btn = document.getElementById("btn")

function clickk () {
    var obj = [
    {
        no : 1, name : "ad", age : 22 
    },
    {
        no :2, name : "abcd", age : 33
    }
]

let tablehtml = `<table border="1">
        <tr>
            <th>Name</th>
            <th>Age</th>
        </tr>`

for(i in obj){
    tablehtml += `
    <tr>
            <td>${obj[i].name}</td>
            <td>${obj[i].age}</td>
    </tr>
    `
}

tablehtml += `</table>`
msg.innerHTML = tablehtml;

}

btn.addEventListener("click",clickk)