const fares = [
  { id: 1, from: 'Banjul', to: 'Serekunda', vehicleType: 'Taxi', price: 15 },
  { id: 2, from: 'Banjul', to: 'Serekunda', vehicleType: 'Bus', price: 12 },
  { id: 3, from: 'Brikama', to: 'Banjul', vehicleType: 'Taxi', price: 25 },
  { id: 4, from: 'Brikama', to: 'Banjul', vehicleType: 'Bus', price: 20 },
  { id: 5, from: 'Soma', to: 'Farafenni', vehicleType: 'Taxi', price: 50 },
  { id: 6, from: 'Basse', to: 'Banjul', vehicleType: 'Bus', price: 120 },
  { id: 7, from: 'Banjul', to: 'Brikama', vehicleType: 'Taxi', price: 25 },
  { id: 8, from: 'Farafenni', to: 'Banjul', vehicleType: 'Bus', price: 75 },
  { id: 9, from: 'Kanifing', to: 'Brikama', vehicleType: 'Taxi', price: 20 },
  { id: 10, from: 'Banjul', to: 'Soma', vehicleType: 'Bus', price: 80 }
];

function getFareById(id) {
  return fares.find(fare => fare.id === id);
}

function getFaresByRoute(from, to) {
  return fares.filter(fare => fare.from === from && fare.to === to);
}

function getFaresByVehicle(vehicleType) {
  return fares.filter(fare => fare.vehicleType === vehicleType);
}

module.exports = { fares, getFareById, getFaresByRoute, getFaresByVehicle };