
//Loop กับ Object
let dataObj = {
  name: "Sombat",
  age: 20,
  isStudent: true,
  address: {
    province: "Nonthaburi",
    contry: "Thailand",
  },
  food: ["KFC", "Pizza", "Burger"],
}

//เข้อถึงข้อมูลแต่ละตัวของ Object ใช้ key
console.log(dataObj.name)
console.log(dataObj.address.province)
console.log(dataObj.food[2])
dataObj.name = "Sommai"
console.log(dataObj.name)
console.log('---------------------')
console.log(dataObj)

//เข้าถึงข้อมูลทุกตัวใน Object
for (let key in dataObj) {
    console.log(key)
    console.log(dataObj[key])
}   
console.log('---------------------')
for(let [key, value ] of dataObj.entries(dataObj)) {
    console.log(key)
    console.log(value)
}
