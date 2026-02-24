const date = new Date();
const month = date.toLocaleString("default", { month: "long",year:"numeric" });
document.getElementById("month").textContent = month;
const getIncome=document.getElementById("income");
const expenseInput = document.getElementById("expense");
const leftInput = document.getElementById("left");
function calculateLeft(){
    const inc=Number(getIncome.value)||0;
    const exp=Number(expenseInput.value)||0;
    const left=inc-exp;
    leftInput.value=left;
}
getIncome.addEventListener("input",calculateLeft);
expenseInput.addEventListener("input",calculateLeft);

const toggleBtn=document.getElementById("themeToggle");
const themeIcon=document.getElementById("themeIcon");
toggleBtn.addEventListener("click",()=>{
    const isDark=document.body.getAttribute("data-theme")=="dark";
    document.body.setAttribute("data-theme",isDark?"light":"dark");
    themeTcon.src=isDark?"icons/lightMode.png":"icons/darkMode.png";
})