//Logical operator execrise Age premission
// var age = 100;
// var greenCard = false
// if (age <= 18 ) {
//   console.log("You are not allowed to attand this party.");
// } else if ( age >19 && greenCard == true) {
//   console.log("You can join us!");
// }
// else if (age > 19 && greenCard == false){
//   console.log("You don't have greencard!!")}

// Password Strength

// var Password = "12345678"
// var len = Password.length
// console.log(len)
// if(len>=8 && Password!="12345678"){
//   console.log("Strong")
// }
// else{
//   console.log("Weak Password!")
// }


// array

const items = [
  {name:'Bike',      price:100},
  {name:'Tv',        price:200  },
  {name:'Album',     price:10  },
  {name:'Book',      price:5  },
  {name:'Phone',     price:500  },
  {name:'Computer',  price:1000  },
  {name:'keyboard',  price:25  }
]

// const filteredItems = items.filter((items)=> {return items.price >=100})
// console.log(filteredItems)

// const itemsName = items.map((items)=>{
//   return items.name
// })
// console.log(itemsName)

// find single element 
// const foundItem = items.find((items)=>{return items.name =="Book"})
// console.log(foundItem)

//foreach
// items.forEach((items)=>{
//   console.log(items.name)
// })