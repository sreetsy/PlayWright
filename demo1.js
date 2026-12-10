"use strict";
let msg1 = "Hello";
console.log(msg1);
//msg1 = 2;
//console.log(msg1)
let age1 = 20;
console.log(age1);
let isActive = true;
console.log(isActive);
let numArray = [1, 2, 3];
console.log(numArray);
let data = "Good morning";
console.log(data);
data = 42;
console.log(data);
data = [2, 4, 6];
console.log(data);
function add(a, b) {
    return a + b;
}
console.log(add(3, 4));
//console.log(add(3,"4")); -- not possible in type script due to data type specific nature
//Object in ts
let user = {
    name: "Bob",
    age: 34
};
//user :(location:"USA") // not possible to add the property from outside of the object in type script
