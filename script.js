let buffer = [];
let display = "";
let num = "";
let ans = null;


const displayButton = document.querySelector('.js-display');

const acButton = document.querySelector('.js-but-ac');

acButton.addEventListener("click", () => {
    displayButton.innerHTML = "0";
    ans = null;
    buffer = [];
    num = "";
    display = "";
    loadDisplay();
})

const numbers = document.querySelectorAll('.js-but-num');

numbers.forEach((number) => {
    number.addEventListener("click", () => {
        num += number.dataset.value;
        console.log(num);
        display += num;
        loadDisplay();
    });
});

const addButton = document.querySelector('.js-but-add');

addButton.addEventListener("click", () => {
    buffer.push(num);
    buffer.push("+");
    num = "";
    display += "+";
    loadDisplay();
});

const subtractButton = document.querySelector('.js-but-sub');

subtractButton.addEventListener("click", () => {
    buffer.push(num);
    buffer.push("-");
    num = "";
    display += "-";
    loadDisplay();
});

const multiplyButton = document.querySelector('.js-but-mul');

multiplyButton.addEventListener("click", () => {
    /* if(num !== "")
    {
        buffer.push(num);
    }
    else
    {
        buffer.push("1");
    } */
    buffer.push(num);
    buffer.push("*");
    num = "";
    display += "*";
    loadDisplay();
});

const divisionButton = document.querySelector('.js-but-div');

divisionButton.addEventListener("click", () => {
    /* if(num !== "")
    {
        buffer.push(num);
    }
    else
    {
        buffer.push("1");
    } */
    buffer.push(num);
    buffer.push("/");
    num = "";
    display += "/";
    loadDisplay();
});

const equalButton = document.querySelector('.js-but-equal');

equalButton.addEventListener("click", () => {
    buffer.push(num);
    num = "";
    console.log(buffer);
    solve();
    showResult();
    buffer = [];
});

function solve()
{
   
    for(let i = 0; i < buffer.length; i++)
    {  
        if(buffer[i] === "+")
        {
            ans = Number(buffer[i - 1]) + Number(buffer[i + 1]);
            buffer[i + 1] = ans;
        }
        else if(buffer[i] === "-")
        {
            ans = Number(buffer[i - 1]) - Number(buffer[i + 1]);
            buffer[i + 1] = ans;
        }
        else if(buffer[i] === "*")
        {
            ans = Number(buffer[i - 1]) * Number(buffer[i + 1]);
            buffer[i + 1] = ans;
        }
        else if(buffer[i] === "/")
        {
            ans = Number(buffer[i - 1]) / Number(buffer[i + 1]);
            buffer[i + 1] = ans;
        }
    }
}

function showResult()
{
    console.log(ans);
    displayButton.innerHTML = ans;
}

function loadDisplay()
{
    displayButton.innerHTML = "";
    for(let i = 0; i < display.length; i++)
    {
        displayButton.innerHTML += display[i];
    }
}
