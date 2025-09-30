const quotes = [
  {
    quote: "( Be yourself; everyone else is already taken. )",
    author: "Oscar Wilde",
  },
  {
    quote: "( You only live once, but if you do it right, once is enough. )",
    author: "Mae West",
  },
  {
    quote: "( If you want to be,you will be. )",
    author: "Adel Salah",
  },
  {
    quote: "( Be the change that you wish to see in the world. )",
    author: "Mahatma Gandhi",
  },
  {
    quote: "( A room without books is like a body without a soul. )",
    author: "Marcus Tullius Cicero",
  },
];

var previousIndex = -1;

function generateQuote() {
  var randomIndex;

  do {
    randomIndex = Math.floor(Math.random() * quotes.length);
  } while (randomIndex === previousIndex);

  previousIndex = randomIndex;

  document.getElementById("quote").innerHTML = quotes[randomIndex].quote;
  document.getElementById(
    "author"
  ).innerHTML = `- ${quotes[randomIndex].author}`;
}

window.onload = generateQuote;
