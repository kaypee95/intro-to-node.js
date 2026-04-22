// Name and Date
const name = "Precious Wokama Jnr";
const currentDate = new Date();

console.log("Name:", name);
console.log("Date:", currentDate.toLocaleDateString());



// Array of Gambian Regions
const gambianRegions = [ "West Coast Region",
                         "Upper River Region", 
                         "Lower River Region",
                         "Central River Region",
                         "North Bank Region"

];

console.log("All Regions:", gambianRegions);
console.log("First Regions:", gambianRegions[0]);
console.log("Number of Regions:", gambianRegions.length);



// Function for welcomeToCity
function welcomeToCity(city) {
  return "Welcome to " + city;
}

console.log(welcomeToCity("Paris"));



// List of cities
const cities = ["Paris",
                "New York",
                "Tokyo"
];

console.log(welcomeToCity(cities[0])); 
console.log(welcomeToCity(cities[1])); 
console.log(welcomeToCity(cities[2])); 


// Print the Node.js version and platform
console.log("Node.js version: " + process.version);
console.log("Platform: " + process.platform);
