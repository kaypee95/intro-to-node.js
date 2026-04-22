const chalk = require('chalk');

const fares = [
  { route: "Banjul → Serekunda", price: 15 },
  { route: "Brikama → Banjul", price: 25 },
  { route: "Soma → Farafenni", price: 50 },
  { route: "Basse → Banjul", price: 120 },
  { route: "Kanifing → Brikama", price: 20 }
];

console.log(chalk.yellow("Available Fares:\n"));

fares.forEach(fare => {
  console.log(
    chalk.blue(fare.route) + " - " + chalk.green(`D${fare.price}`)
  );
});