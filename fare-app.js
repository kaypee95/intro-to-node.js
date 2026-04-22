const chalk = require('chalk');
const { fares, getFareById, getFaresByRoute, getFaresByVehicle } = require('./fare-data.js');

// Display all fares
console.log(chalk.yellow('\n=== All Fares ==='));
fares.forEach(fare => {
  console.log(chalk.blue(`${fare.from} → ${fare.to}`) + ' - ' + chalk.green(`D${fare.price}`) + ` (${fare.vehicleType})`);
});

// Test getFareById
console.log(chalk.yellow('\n=== Get Fare By ID (id: 3) ==='));
const fareById = getFareById(3);
if (fareById) {
  console.log(chalk.green(`✓ Found: ${fareById.from} → ${fareById.to} - D${fareById.price}`));
} else {
  console.log(chalk.red('✗ Fare not found'));
}

// Test getFaresByRoute
console.log(chalk.yellow('\n=== Get Fares By Route (Banjul → Serekunda) ==='));
const faresByRoute = getFaresByRoute('Banjul', 'Serekunda');
if (faresByRoute.length > 0) {
  faresByRoute.forEach(fare => {
    console.log(chalk.green(`✓ ${fare.vehicleType} - D${fare.price}`));
  });
} else {
  console.log(chalk.red('✗ No fares found for this route'));
}

// Test getFaresByVehicle
console.log(chalk.yellow('\n=== Get Fares By Vehicle (Bus) ==='));
const faresByVehicle = getFaresByVehicle('Bus');
if (faresByVehicle.length > 0) {
  faresByVehicle.forEach(fare => {
    console.log(chalk.green(`✓ ${fare.from} → ${fare.to} - D${fare.price}`));
  });
} else {
  console.log(chalk.red('✗ No fares found for this vehicle type'));
}