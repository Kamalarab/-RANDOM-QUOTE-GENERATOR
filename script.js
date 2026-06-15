const quotes = [
    "The best way to get started is to quit talking and begin doing.",
    "Success is not final, failure is not fatal: it is the courage to continue that counts.",
    "Don't watch the clock; do what it does. Keep going.",
    "Believe you can and you're halfway there.",
    "Dream big and dare to fail.",
    "Every moment is a fresh beginning."
];

const quoteElement = document.getElementById("quote");
const button = document.getElementById("btn");

button.addEventListener("click", () => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    quoteElement.textContent = quotes[randomIndex];
});