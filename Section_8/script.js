// /* objects , Array*/


// // 1 - OBJECTS

// // built-in objects
// var txt="Hello World!";
// document.write(txt.length) ;

// var str="Hello world!" ;
// document.write(str.toUpperCase());

// // // Declare Object
// // var person = {firstName:"John", lastName:"Doe", age:50, eyeColor:"blue"};

// // OR using a new keyword 

// var person = new Object();
// var x = {};
// var person = {name:'ali', }
// person.name = 'Joe';
// person.age = 20;
// person.address = 'Al-Minya';

// person.name = 'Mary';
// alert(person.name);

// person.firstName = "John";
// person.lastName = "Doe";
// person.age = 50;
// person.eyeColor = "blue";

// alert(person.eyeColor);

var person = {
    firstName: "John",
    lastName : "Doe",
    id       : 5566,
    fullName : function() {
       return this.firstName + " " + this.lastName;
    }
};

document.getElementById("demo").innerHTML = person.fullName();

// use constructor to create object 
function Person(first, last, age, address) {
    this.firstName = first;
    this.lastName = last;
    this.age = age;
    this.address = address;
    this.name = function() { return this.firstName + " " + this.lastName };
}

var myFather = new Person("John", "Doe", 50, "blue");
var myMother = new Person("Sally", "Rally", 48, "green");
document.getElementById("demo").innerHTML = "My father is " + myFather.name(); 
document.getElementById("demo").innerHTML = "My father is " + myFather.age + ". My mother is " + myMother.age + "."; 


