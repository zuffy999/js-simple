// Theme: functions

/*
    function declaration
    function expression
    anonymous function
    arrow function
    closure
    Immediately Invoked Function Expression
    top order function
    recursive
*/
console.log(summa(5, 15));

let age = 15;

// function declaration
function summa(a = 0, b = 0) {
    if (typeof a === 'number' && typeof b === 'number') {
        return a + b;
    }
    throw new Error("Arguments invalid");
}

/*console.log(summa(15, 658));
console.log(summa(15, 658, 15, 985));
console.log(summa());
console.log(summa(45));
console.log(summa("BBacя"));
console.log(summa(true));
console.log(summa(null, {})); */


// function expression - anonymous function
let multy = function (a = 0, b = 0) {
    // arguments
    let result = 1;
    for (let i = 0; i < arguments.length; i++) {
        if (typeof arguments[i] === 'number') {
            result *= arguments[i];
        }
    }

};

console.log(multy(15.5, 0));                  // 0
console.log(multy(15.5, 1, 45, 98, 6587));    // 450254385

// arrow function
let div = (a = 0, b = 1) => {
    if (b !== 0) {
        return a / b;
    }
    throw new Error("Divide by zero!!!!!");
}

// closure
let A = (a, b) => {
    console.log(a + b);
    A = (c) => {
        return Math.E * Math.PI * a / b + c; 
    }
}
console.log(A(15, 65));
console.log(A(15, 65));
console.log(A(15, 65));


let calc = (a, b, operation) => {
    let sum = () => {       // private scope    
        return a + b;
    }
    let div = () => {       // private scope
        return a / b;       
    }
    let sub = () => {       // private scope
        return b - a;       
    }

    switch (operation) {
        case '+': {
            return sum(a, b);
        }
        case '*': {
            return multy(a, b); 
        }
        case '/': {
            return div(a, b);
        }
        case '-': {
            return sub(a, b);
        }
        
    }
}


console.log(calc(5, "10", '+'));   
console.log(calc(10, 3, '-'));
console.log(calc(10, 0, '/'));    
console.log(calc(4, 2, '%'));      
console.log(calc(4, 2, '*'));




// Immediately Invoked Function Expression


(() => {
    // locale namespace

    // top order function
    let topOrderFunction = () => {
        // secret work
        let res = a * b + Math.PI / Math.E;

        return new function (res) {
            return Math.log(res);
        }
    }
    

})()