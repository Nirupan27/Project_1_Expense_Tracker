const balance = document.getElementById("#balance");
const inc_amount = document.getElementById("#inc-amount");
const exp_amount = document.getElementById("#exp-amount");
const transact = document.getElementById("#transact");
const form = document.getElementById("#form");
const amount = document.getElementById("#amount");
const desc= document.getElementById("#desc");

const dummydata = [   
    {id : 1, decription : "flower", amount : -100},
    {id : 2, decription : "salary", amount : 40000},
    {id : 3, decription : "food", amount : -1000},
    {id : 4, decription : "pickme", amount : 1500},


];
let transaction = dummydata

function loadTransactionDetails(transaction){
    const sign = transaction.amount < 0 ? "-" : "+";
    const item = document.createElement("li");
    item.classList.add(transaction.amount < 0 ? "exp" : "inc");
    item.innerHTML = `
    ${transaction.description}
    <span> ${sign} </span>
    <button class= "button-del onclick = ""> x </button>
    `;

    // transaction.appendChild(item);
    // console.log(item);
//     console.log(transaction);

function removeTrans(id){
    if (confirm ("Are you want to remove this transaction !")){
        transaction = transaction.filter( (transaction) => transaction.id != id);
    }else{
        return;
    }
}
}
function config() { 
    transaction.innerHTML = "";
    transaction.forEach(loadTransactionDetails);
}

window.addEventListener("load", function () {
    config();
}
);