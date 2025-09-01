const express = require("express");

const collectibles = [
  { name: "shiny ball", price: 5.95 },
  { name: "autographed picture of a dog", price: 10 },
  { name: "vintage 1970s yogurt SOLD AS-IS", price: 0.99 },
];

const shoes = [
  { name: "Birkenstocks", price: 50, type: "sandal" },
  { name: "Air Jordans", price: 500, type: "sneaker" },
  { name: "Air Mahomeses", price: 501, type: "sneaker" },
  { name: "Utility Boots", price: 20, type: "boot" },
  { name: "Velcro Sandals", price: 15, type: "sandal" },
  { name: "Jet Boots", price: 1000, type: "boot" },
  { name: "Fifty-Inch Heels", price: 175, type: "heel" },
];

// Initiate Express
const app = express();

app.get("/roll/:dice", (req, res) => {
  const dice = req.params.dice;
  if (dice != Number(dice)) {
    res.send(`You must specify a number`);
  } else {
    res.send(`You rolled a ${Math.floor(Math.random() * dice) + 1}`);
  }
});

app.get("/collectibles/:index", (req, res) => {
  const index = req.params.index;

  for (let i = 0; i < collectibles.length; i++) {
    if (index === collectibles[i].name) {
      res.send(
        `So you want the ${collectibles[i].name}. For ${collectibles[i].price} it can. be yours!`
      );
    }
  }

  res.send("This item is not yet in stock");
});

app.get("/", (req, res) => {
  console.log("hello");
  res.send("Hello World!");
});

app.get("/greet/:name", (req, res) => {
  const name = req.params.name;
  console.log(`Hello there ${name}`);
  res.send(`Hello there ${name}!`);
});

app.get("/shoes", (req, res) => {
  const { minPrice, maxPrice, type } = req.query;
  let finalOutput = [...shoes];

  if (minPrice) {
    finalOutput = finalOutput.filter((shoe) => {
      return shoe.price >= minPrice;
    });
  }
  if (maxPrice) {
    finalOutput = finalOutput.filter((shoe) => {
      return shoe.price <= maxPrice;
    });
  }
  if (type) {
    finalOutput = finalOutput.filter((shoe) => {
      return shoe.type === type;
    });
  }
  res.send(finalOutput);
});

// set up and run server
app.listen(3000, () => {
  console.log("Listen on port 3000");
});
