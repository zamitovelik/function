let name = prompt("Введите ваше имя")
let birthYear = +prompt("Введите ваш год рождения")
let currentYear = +prompt("Введите текущий год")
function info (name, birthYear, currentYear) {
    let age = currentYear - birthYear
    let result = `${name}, Ваш возраст ${age}`
    return result
}
console.log(info(name, birthYear, currentYear))

let count = parseInt(prompt('Введите количество примеров:'));
let operators = ['+', '-', '*', '/'];

for (let i = 1; i <= count; i++) {
    let num1 = Math.floor(Math.random() * 9) + 1;
    let num2 = Math.floor(Math.random() * 9) + 1;
    let operator = operators[Math.floor(Math.random() * operators.length)];
    
    let example = `${num1} ${operator} ${num2}`;
    let userAnswer = parseFloat(prompt(`${example}`));

    let correctAnswer;
    if (operator === '+') correctAnswer = num1 + num2;
    else if (operator === '-') correctAnswer = num1 - num2;
    else if (operator === '*') correctAnswer = num1 * num2;
    else if (operator === '/') correctAnswer = num1 / num2;
    
    if (Math.abs(userAnswer - correctAnswer) < 0.01) {
        console.log(`Ваш ответ верный - ${userAnswer}`);
    } else {
        console.log(`Ваш ответ не верный - ${userAnswer}. Правильный ответ - ${correctAnswer}!`);
    }
}



