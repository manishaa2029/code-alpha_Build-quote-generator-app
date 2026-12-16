// Array of quotes
const quotes = [
    {
        text: "The best way to predict the future is to create it.",
        author: "Peter Drucker"
    },
    {
        text: "Believe you can and you're halfway there.",
        author: "Theodore Roosevelt"
    },
    {
        text: "Dream big and dare to fail.",
        author: "Norman Vaughan"
    },
    {
        text: "It always seems impossible until it's done.",
        author: "Nelson Mandela"
    },
    {
        text: "Do what you can, with what you have, where you are.",
        author: "Theodore Roosevelt"
    },
    {
        text: "Success is not final, failure is not fatal.",
        author: "Winston Churchill"
    },
    {
        text: "Great things are done by a series of small things brought together.",
        author: "Vincent van Gogh"
    },
    {
        text: "Stay hungry, stay foolish.",
        author: "Steve Jobs"
    },
    {
        text: "The secret of getting ahead is getting started.",
        author: "Mark Twain"
    },
    {
        text: "Everything you can imagine is real.",
        author: "Pablo Picasso"
    }
];

// Get HTML elements
const quoteElement = document.getElementById("quote");
const authorElement = document.getElementById("author");
const newQuoteBtn = document.getElementById("newQuoteBtn");

// Store the previous quote index
let previousIndex = -1;

// Function to generate a random quote
function generateQuote() {

    let randomIndex;

    // Prevent the same quote appearing twice in a row
    do {
        randomIndex = Math.floor(
            Math.random() * quotes.length
        );
    } while (
        quotes.length > 1 &&
        randomIndex === previousIndex
    );

    // Save the selected index
    previousIndex = randomIndex;

    // Get the selected quote
    const selectedQuote = quotes[randomIndex];

    // Display quote and author
    quoteElement.textContent =
        `"${selectedQuote.text}"`;

    authorElement.textContent =
        "— " + selectedQuote.author;
}

// Generate a quote when the app opens
generateQuote();

// Generate another quote when button is clicked
newQuoteBtn.addEventListener(
    "click",
    generateQuote
);