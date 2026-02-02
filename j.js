//this

class product{
    constructor( name, price, color){
        this.name=name;
        this.price=price;
        this.color=color;
    }
    dabace(){
        console.log(`product: ${this.name}`);
        console.log(`price: $${this.price.toFixed(2)}`)
        console.log(`color ${this.color}`)
    }

    xisabiye(canshur){
        return this.price + (this.price * canshur);


    }
}
const canshur = 0.01; 

const product1 = new product("shaati", 7.70,"cadan")
const product2 = new product("qamiis", 23.60,"madow")
const product3 = new product("buume", 23.40, "ciyartoy")

product1.dabace();


const cadad = product1.xisabiye(canshur);
console.log(`cadada qimaha iyo canshurta waa $${cadad.toFixed(2)}`)


const person= {
    name: "ahame",
    age: 20
}

const enters = Object.entries(person)
console.log(enters)