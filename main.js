const dollars = document.getElementById('dollars-output');
const quarters = document.getElementById('quarters-output');
const dimes = document.getElementById('dimes-output');
const nickels = document.getElementById('nickels-output');
const pennies = document.getElementById('pennies-output');

const cashInput = document.getElementById('amount-received'); 
const costInput = document.getElementById('amount-due');
const calculate = document.getElementById('calculate-change');

function findChange(cost, cash) {

    let diff = cash - cost;

    let change = Math.round(diff * 100);

    const numDollars =Math.floor(change / 100);
    change %= 100;

    const numQuarters = Math.floor(change / 25);
    change %= 25;

    const numDimes = Math.floor(change / 10);
    change %= 10;

    const numNickels = Math.floor(change / 5);
    change %= 5;

    const numPennies = change;
    
    dollars.textContent = numDollars;
    quarters.textContent = numQuarters;
    dimes.textContent = numDimes;
    nickels.textContent = numNickels;
    pennies.textContent = numPennies;
    
    return Number((diff).toFixed(2));
}

calculate.addEventListener('click', () => {
    const costValue = Number(costInput.value);
    const cashValue = Number(cashInput.value);
    findChange(costValue, cashValue);
});

