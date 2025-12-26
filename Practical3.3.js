function sayHello() {
    console.log("Hello!");
}

sayHello();

// Function with input
function greet(name) {
    console.log("Hello, " + name);
}

greet("Alice");
greet("Bob");

function add(a, b) {
    return a + b;
}

console.log(add(5, 3));

// VAR - old way
var x = 10;
console.log("var x =", x);

let y = 20;
y = 25;
console.log("let y =", y);

const z = 30;

console.log("const z =", z);

function showScope() {
    var a = 1;
    let b = 2;
    const c = 3;

    if (true) {
        var a = 10;
        let b = 20;
        const c = 30;

        console.log("Inside block:", a, b, c); // 10, 20, 30
    }

    console.log("Outside block:", a, b, c); // 10, 2, 3
}

showScope();