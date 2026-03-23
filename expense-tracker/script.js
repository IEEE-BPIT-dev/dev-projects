
let balance = 0;
let income = 0;
let expense = 0;


const amount = document.querySelector("#amount");
const desc = document.querySelector("#desc");
const dropdown = document.querySelector("#dropdown");
const btn  = document.querySelector("#addtrans");
const list = document.querySelector("#transaction-list");
const balance1 = document.querySelector("#balance");
    const income1 = document.querySelector("#income");
    const expense1 = document.querySelector("#expense");1
    

btn.addEventListener("click",function(event){        
event.preventDefault();
const amtt= Number(amount.value);
const des = desc.value;
const dropp = dropdown.value;

const li = document.createElement("li");
li.textContent= `${dropp} - ₹${amtt} (${des})`;
list.appendChild(li);


const amt = Number(amount.value);
const drop = dropdown.value;

if(drop=="income"){
    income = income+amt;}
    else if(drop=="expense") {
        expense = expense+amt;
    }
   balance = income-expense;

balance1.textContent = `Total-Balance: ₹${balance}`;
income1.textContent = `Income: ₹${income}`;
expense1.textContent = `Expenses: ₹${expense}`;
amount.value = "";
desc.value = "";




});
