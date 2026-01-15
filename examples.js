const count = parseInt(prompt('Введите количество примеров:'));
const operators = ['+', '-', '*', '/'];

for (let i = 1; i <= count; i++) {
    const num1 = Math.floor(Math.random() * 20) + 1;
    const num2 = Math.floor(Math.random() * 20) + 1;
    const operator = operators[Math.floor(Math.random() * operators.length)];
    
    const example = `${num1} ${operator} ${num2}`;
    const userAnswer = parseFloat(prompt(`Пример ${i}: ${example}`));
    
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
