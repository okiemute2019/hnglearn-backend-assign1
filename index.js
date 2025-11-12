/* let x = 5;
let y = "*****";
let b = y;

while (x <= 5){
    console.log(y);
    y = y + "*";
    x++;
}

while (x >= 1){
    console.log(y);
    y = y.substring(0, y.length - 1);
    x--;
} */

/* const calculateSquare = side => {
    const area = side * side;
    const perimeter = 4 * side;
    console.log(`The square side is ${side}`);
    console.log(`The area of the square is ${area}`);
    console.log(`The perimeter of the square is ${perimeter}`);
}

calculateSquare(5); */

/* let person = {
    name: "James",
    age: 25,
    greet: function greet(){
        console.log(`Hello! My name is ${this.name} and I'm ${this.age} years old.`);
    }
}

person.greet(); */

let cashRegister = {
    cart: [],
    items: [{name: "Phone",price: 300},{name: "Smart TV", price: 220}, {name: "Gaming Console", price: 150}],
    addItem: function (item){
        for (let i=0; i < this.items.length; i++){
            
        }
    }
}