const chalk = require('chalk');

// Helper function to simulate a delay
function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// Async function 1 - returns after 1 second
async function fetchFare1() {
  await delay(1000);
  return { from: 'Banjul', to: 'Serekunda', price: 15 };
}

// Async function 2 - returns after 0.5 seconds
async function fetchFare2() {
  await delay(500);
  return { from: 'Brikama', to: 'Banjul', price: 25 };
}

// Async function 3 - returns after 0.3 seconds
async function fetchFare3() {
  await delay(300);
  return { from: 'Soma', to: 'Farafenni', price: 50 };
}

// Call all three and display in order they complete
async function main() {
  console.log(chalk.yellow('Fetching fares...\n'));

  // Run all three at the same time
  const [fare1, fare2, fare3] = await Promise.all([
    fetchFare1().then(fare => {
      console.log(chalk.green(`✓ Fare 1 received: ${fare.from} → ${fare.to} - D${fare.price}`));
      return fare;
    }),
    fetchFare2().then(fare => {
      console.log(chalk.green(`✓ Fare 2 received: ${fare.from} → ${fare.to} - D${fare.price}`));
      return fare;
    }),
    fetchFare3().then(fare => {
      console.log(chalk.green(`✓ Fare 3 received: ${fare.from} → ${fare.to} - D${fare.price}`));
      return fare;
    })
  ]);

  console.log(chalk.yellow('\nAll fares received!'));
}

main();