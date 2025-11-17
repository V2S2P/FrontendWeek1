console.log("START OF FILE");

// 1.1
let names = ["Lars","Jan","Rikke","Camille","Peter"];

// Filter names of length <= 3
let shortNames = names.filter(name => name.length <= 3);

// Print using foreach
console.log("Original Names: ");
names.forEach(n => console.log(n));

console.log("\nShort names (less than 3 letters)");
shortNames.filter(n => console.log(n));

// 1.2
console.log("\nTo uppercase");
let uppercase = names.map(n => n.toUpperCase());
uppercase.forEach(n => console.log(n));

// 1.3
function namesToHtmlList(arr) {
    const listItems = arr.map(name => `<li>${name}</li>`).join("");
    return `<ul>${listItems}</ul>`;
}

let html = namesToHtmlList(["Lars", "Peter", "Jan", "Ian"]);
console.log("\nHTML list:");
console.log(html);
console.log("\n"); // extra newline

// 1.4
console.log("\n");
let cars = [
    { id: 1, year: 1997, make: 'Ford', model: 'E350', price: 3000 },
    { id: 2, year: 1999, make: 'Chevy', model: 'Venture', price: 4900 },
    { id: 3, year: 2000, make: 'Chevy', model: 'Venture', price: 5000 },
    { id: 4, year: 1996, make: 'Jeep', model: 'Grand Cherokee', price: 4799 },
    { id: 5, year: 2005, make: 'Volvo', model: 'V70', price: 44799 }
];

let newerThan1999 = cars.filter(c => c.year > 1999);
console.log("\nCars newer than 1999:");
console.log(newerThan1999);

let allVolvos = cars.filter(c => c.make === "Volvo");
console.log("\nAll Volvos:", allVolvos);

let cheapCars = cars.filter(c => c.price < 5000);
console.log("\nCheap cars:", JSON.stringify(cheapCars, null, 1));

// 1.4.2
function carsToSQL(cars) {
    return cars
        .map(c =>
            `INSERT INTO cars (id,year,make,model,price) VALUES (${c.id}, ${c.year}, '${c.make}', '${c.model}', ${c.price});`
        )
        .join("\n");
}

let sql = carsToSQL(cars);
console.log("\nSQL Insert Statements:");
console.log(sql);

// Helpful debug log to confirm the file runs
console.log("Exercises.js loaded");

// 2.1.1 - Set initial color
const divs = document.getElementsByTagName("div");
for (let d of divs) {
    d.style.backgroundColor = "lightblue";
}

// 2.1.2 - Button click handler
document.getElementById("colorButton").addEventListener("click", function () {
    document.getElementById("d1").style.backgroundColor = "red";
    document.getElementById("d2").style.backgroundColor = "green";
    document.getElementById("d3").style.backgroundColor = "blue";
});





