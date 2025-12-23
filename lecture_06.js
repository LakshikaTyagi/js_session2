// lecture 6 : this keyword in js

"use strict"; //to go inside strict mode
// this in global space
console.log(this);

// this inside function
function x() {
    console.log(this);
    // the value depends on strict & non-strict mode
}
x(); 

// this in non-strict mode - "this substitution"

// this keyword value depends on how this is called 
window.x();

// this inside object's method
const obj = {
    a : 10,
    x : function () {
        console.log(this); //value of this keyword is object
    } //now x is a method (function as a part of object are methods )
}
obj.x();

// 3 important functions : 1.call , 2.apply, 3.bind (sharing methods)

const student = {
    name : "lakshika",
    printName : function () {
        console.log(this.name);
    }
}

const student2 = {
    name : "deepika",

}
student.printName();
student.printName.call(student2); //value of this = student2

// this inside arrow functions

const obj1 = {
    a : 5,
    x : () => {
        console.log(this);
    }
}
obj1.x();

const obj2 = {
    a : 5,
    x : function () {
        const y = () => {
            console.log(this);
        }
        y();
    }
}
obj2.x();   //{a : 5, x : f}
// here, the enclosing context is function x , so this keyword will behave as if it were present inside x 

// this keyword in DOM
// this inside DOM elements : reference to HTML elements


// this inside class , constructors also behaves differently