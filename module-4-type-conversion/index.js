
/*Tipe Daa Primitive */
//String
const nama = 'Aulia Agustina Anjani'
const negara = "Indonesia"
const domisili= '${nama} Malang'

//Number
const umur = 26.5

//boolean
const isMarried = true

//Undifiened
let x 

//null
const person = null

//symbol
const symbol1 = Symbol("description 1")

//BigInt
const bigInt =155677788999n


/*Tipe Data Reference */
//Tipe Data Object
const orang = {
    nama: "Aulia",
    umur : 24,
    negara: "Indonesia",
    domisili:"Malang"
}
//Tipe Data Array
const hobby = [
    "Sepak Bola",
    "Basket",
    "Catur"

]

//Tipe Data Function
function sayHello(){
    return "Hello from kenapa coding"
}

const output = sayHello

console.log(output, typeof output)

/*Perbedaan Primitif VS Reference*/
// Tipe data primitif
 let a = 10
 let b = a // b menyimpanan salinan nilai dari a, otomatis b akan tetap 10

 a = 20
 console.log(b) // otomatis output = 10

 // tipe data reference
 let obj1= {nama: "aulia"}
 let obj2 = obj1//obj menyimpan ferefensi sama dg obj 1
 
 obj1.nama = "indah"
 console.log(obj2)
