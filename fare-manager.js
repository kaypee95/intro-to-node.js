const fs = require('fs').promises;

async function manageFares() {
  // Step 1: Create my-fares.json with 3 fares
  const initialFares = [
    { from: 'Banjul', to: 'Serekunda', vehicleType: 'Taxi', price: 15 },
    { from: 'Brikama', to: 'Banjul', vehicleType: 'Bus', price: 25 },
    { from: 'Soma', to: 'Farafenni', vehicleType: 'Taxi', price: 50 }
  ];

  try {
    await fs.writeFile('my-fares.json', JSON.stringify(initialFares, null, 2));
    console.log('✓ my-fares.json created!');

    // Step 2: Read the file back
    const data = await fs.readFile('my-fares.json', 'utf8');
    const fares = JSON.parse(data);
    console.log('\nFares read from file:', fares);

    // Step 3: Add a new fare
    fares.push({ from: 'Basse', to: 'Banjul', vehicleType: 'Bus', price: 120 });

    // Step 4: Write updated array back
    await fs.writeFile('my-fares.json', JSON.stringify(fares, null, 2));
    console.log('\n✓ New fare added and file updated!');

    // Step 5: Read again to verify
    const updatedData = await fs.readFile('my-fares.json', 'utf8');
    console.log('\nVerified updated fares:', JSON.parse(updatedData));

  } catch (error) {
    console.log('Error:', error.message);
  }
}

manageFares();