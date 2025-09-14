// Get all required elements
const descriptionInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const addButton = document.getElementById("transaction-btn");

const balanceText = document.getElementById("balance");
const transactionArea = document.getElementById("transaction-details");

let totalIncome = 0;
let totalExpense = 0;

addButton.onclick = () => {
    let description = descriptionInput.value;
    let amount = amountInput.value;

    if (description === "" && amount === "") {
        alert("Please enter both description and amount");
        return;
    }

    if (description === "") {
        alert("Please enter the description");
        return;
    }

    if (amount === "" || amount == 0) {
        alert("Please enter a valid amount");
        return;
    }

    addTransaction(description, amount);
    descriptionInput.value = "";
    amountInput.value = "";

    updateDisplay();
}

function addTransaction(text, money) {
    let moneyValue = Number(money);

    let newDiv = document.createElement("div");
    newDiv.className = "transaction-details";

    if (moneyValue < 0) {
        newDiv.style.borderLeft = "5px solid #ed5151"; 
    } else {
        newDiv.style.borderLeft = "5px solid #1dd1a1";
    }

    let descriptionPara = document.createElement("p");
    descriptionPara.textContent = text;

    let amountPara = document.createElement("p");
    if (moneyValue < 0) {
        amountPara.textContent = moneyValue;
    } else {
        amountPara.textContent = "+" + moneyValue;
    }

    transactionArea.appendChild(newDiv);
    newDiv.appendChild(descriptionPara);
    newDiv.appendChild(amountPara);

    let closeBtn = document.createElement("span");
    closeBtn.className = "close-btn";
    closeBtn.innerHTML = "&times;";

    newDiv.appendChild(closeBtn);

    if (moneyValue < 0) {
        totalExpense = totalExpense + Math.abs(moneyValue);
    } else {
        totalIncome = totalIncome + moneyValue;
    }

    updateDisplay();

        closeBtn.onclick = () => {

        const amountText = amountPara.textContent;
        const actualAmount = Number(amountText);

        if (actualAmount < 0) {
            totalExpense = totalExpense - Math.abs(actualAmount);
        } else {
            totalIncome = totalIncome - actualAmount;
        }
        
        transactionArea.removeChild(newDiv);

        updateDisplay();
    };
}

function updateDisplay() {
    let incomeText = "₹ " + totalIncome;
    let expenseText = "₹ " + totalExpense;
    let balance = totalIncome - totalExpense;
    let balanceTextValue = "₹ " + balance;

    document.getElementById("incomeValue").textContent = incomeText;
    document.getElementById("expenseValue").textContent = expenseText;
    balanceText.textContent = balanceTextValue;
}
