function soma(a, b){
    return a + b;
}

soma1 = function (a, b){
    return a+b;
} 

//arrow function
soma2 = (a, b) => {
    return a + b;
}

soma3 = (a, b) => a+b;


// função anônima
(a, b) => a+b;



console.log(soma3(1, 3))