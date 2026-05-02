let drinks = ["Latte", "Tea", "Espresso"];
let pastries = ["Croissant", "Muffin", "Bagel"];
console.log("Number of drinks: " + drinks.length);
console.log("Number of pastries: " + pastries.length);


console.log("Drink: " + drinks[0] +  ", Pastry: " + pastries[2]);
console.log("Drink: " + drinks[1] +  ", Pastry: " + pastries[1]);
console.log("Drink: " + drinks[2] +  ", Pastry: " + pastries[0]);


let drinkIndex = 1;
let pastryIndex = 2; 
console.log("Selected Drink: " + drinks[drinkIndex]);
console.log("Selected Pastry: " + pastries[pastryIndex]);


for (let i = 0; i < drinks.length; i++) {
  console.log("Drink order: " + drinks[i]);
}


drinks.push("Mocha");
pastries.push("Danish");
console.log("New drink count: " + drinks.length);
console.log("New pastry count: " + pastries.length);


drinks.push("Flat White");
console.log("Updated drink count: " + drinks.length);
let drinkSelect = drinks.length - 1; 
let pastrySelect = 0;             
console.log("Customer Order - Drink: " + drinks[drinkSelect]);
console.log("Customer Order - Pastry: " + pastries[pastrySelect]);