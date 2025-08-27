const a = 1
const b = 2
const c = 6
const d = 3

if (d > a & d > b & c > a & c > b & d > c & a < b) {
    console.log("C es el mayor y A es el menor de todos")
} else if (d > a & d > b & d > c & a == c) {
    console, log("D es mayor y los numero A y B son los menores")
} else if (c == d & c > a & c > b & a == b) {
    console.log("C y D son iguales y mayores A y B son iguales pero menores")
} else if (c == d & a < d & b < d){
    console.log ("C y D son iguales y a es el menor")
}else if (d > a & d > b & d > c &) {
    console.log("D es el mayor")
}else if (a == b & c == d & a > c){ 
    console.log ("A y B son iguales y mayores C y D son iguales pero menores")
}else if (a == d & c == b & a > c){
    console.log("A y D son iguales y mayores C y B son iguales pero menores")
}else if (a == c & b == d & b > a){
    console.log("B y D son iguales y mayores A y C son iguales pero menores")
}else if (a == d & b == c & b > d){
    console.log("B y C son iguales y mayores A y D son iguales pero menores")
}



