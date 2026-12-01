const birthYear = 2002;
const thisYear = 2026;
const firstName = "Pablo";
const lastName = "Benavides";

const fullname = firstName + " " + lastName;
const age = thisYear - birthYear;

const greeting = "Hello! My name is " + fullname + " and I am " + age + " years old.";

console.log(greeting);

module.exports = {
  greeting,
  age,
  fullname
}