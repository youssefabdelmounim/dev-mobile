var x= 5
var x=11
let y=10 
// let y=12
const z=15
console.log(x)
console.log(y)
console.log(z)


function testScope() {
  if (true) {
    var a = "var visible partout";
    //let b = "let visible ici seulement";
  }
  console.log(a);
  //console.log(b); // Pourquoi erreur ?
}
testScope();
function sayHello(name) {
  return Bonjour ${name};
}

const sayHelloArrow = (name) => Bonjour ${name};
//returne rien name n a aucune affectation
const person = {
  name: "Sara",
  sayHello: function () {
    console.log("Bonjour " + this.name);
  },
  sayHelloArrow: () => {
    console.log("Bonjour " + this.name);
  },
};

person.sayHello();
person.sayHelloArrow();
// Bonjour Sara
// Bonjour undefined