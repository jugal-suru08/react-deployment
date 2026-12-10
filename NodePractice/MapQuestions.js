// Used to transform every element of an array.
// Returns a new array.
// Original array is not modified.
// New array length is the same as the original.

// const names = ["john", "alice", "bob"];

// const Upper = names.map((name) => name.toUpperCase());

// console.log(Upper);

// const names = ["John", "Alice", "Bob"];

// const AddMr = names.map((name) => `Mr .${name}`)

// console.log(AddMr);

// const users = [
//     { id: 1, name: "John", age: 25 },
//     { id: 2, name: "Alice", age: 30 },
//     { id: 3, name: "Bob", age: 22 }
// ];

// const userNames = users.map((user) => user.name)

// console.log(userNames);

// const users = [
//     { name: "John", age: 17 },
//     { name: "Alice", age: 22 },
//     { name: "Bob", age: 15 }
// ];

// const Age = users.map((user)=> {
//     return {
//         ...user,
//         isAdult: user.age >= 18
//     }
// })

// console.log(Age);

// const users = [
//     { firstName: "John", lastName: "Doe" },
//     { firstName: "Alice", lastName: "Smith" },
//     { firstName: "Bob", lastName: "Brown" }
// ];

// const combine = users.map((user) =>`${user.firstName} ${user.lastName}`)

// console.log(combine);

//  const fruitss = ["Apple", "Banana", "Mango"];

// const AddFruits = fruitss.map((fruit)=> ({
//           name : fruit
// }))

// console.log(AddFruits);

// const fruits = ["Apple", "Banana", "Mango"];

// const AddFruit = fruits.map((fruit)=> ({
//           name: `${fruit}`
// }))

// console.log(AddFruit);

// const products = [
//     { name: "Laptop", price: 50000 },
//     { name: "Phone", price: 20000 },
//     { name: "Mouse", price: 1000 }
// ];

// const gst = products.map((product) => {
//     return {
//         ...product,
//        price: product.price + (product.price * 0.18)
//     }
// })

// console.log(gst);

// console.log(products);

const nums = [10, 20, 30, 40];

// const print = nums.map((index,value) => {
//     console.log(index,value)
// })

// console.log(print);

//  const sum = nums.reduce((acc,curr) => acc+curr,0)

//  console.log(sum);

//   const nums2 = [10, 80, 45, 12, 95, 30];

//  const max = nums2.reduce((acc,curr) => {
//     if (acc > curr) {
//         return acc
//     }
//     else {
//         return curr
//     }
//  },nums2[0])

//  console.log(max);

//  const nums3 = [2, 5, 8, 11, 14, 17, 20];

//  const even = nums3.reduce((acc,curr)=> {
//     if (curr % 2 === 0) {
//         acc.push(curr)
//     }
//     return acc
//  },[])

//  console.log(even);

//  const emp = [
//     { name: "John", salary: 50000 },
//     { name: "Alice", salary: 80000 },
//     { name: "Bob", salary: 60000 }
// ];

// const highestSalary = emp.reduce((acc,curr) => {
//     if(curr.salary > acc.salary) {
//         return curr
//     }
//     else {
//         return acc
//     }
// },emp[0])

// console.log(highestSalary);

// const employees = [
//     { id: 1, name: "Rahul", salary: 50000, department: "IT" },
//     { id: 2, name: "Amit", salary: 60000, department: "HR" },
//     { id: 3, name: "Priya", salary: 75000, department: "IT" },
//     { id: 4, name: "Sneha", salary: 40000, department: "Finance" }
// ];

// const result = employees.map((emp) => {
//     return {
//         name: emp.name,
//         dept: emp.department,
//         salary: emp.salary * 1.10
//     }
// })

// console.log(result);

// const products = [
//     { id: 1, name: "Laptop", price: 50000, quantity: 2 },
//     { id: 2, name: "Mobile", price: 20000, quantity: 3 },
//     { id: 3, name: "Keyboard", price: 1500, quantity: 5 },
//     { id: 4, name: "Monitor", price: 12000, quantity: 2 }
// ];

// const output = products.map((prod) => {
//     return {
//         ProdName: prod.name,
//         Price: prod.price,
//         TotalPrice: prod.price * prod.quantity,
//         InStock: prod.quantity > 0 ? "True" : "False"
//     }
// })

// console.log(output);

// const users = [
//     { id: 1, name: "Rahul", age: 22, role: "user" },
//     { id: 2, name: "Priya", age: 25, role: "admin" },
//     { id: 3, name: "Amit", age: 28, role: "user" }
// ];

// const output = users.map((user) => {
//     return {
//         ...user,
//         isAdult: user.age >=18 ? "Yes" : "No",
//         Access: user.role ==="admin" ? "Full Access" : "Limited Access"
//     }
// });

// console.log(output);

// const employees = [
//   { id: 1, name: "Rahul", salary: 50000, department: "IT" },
//   { id: 2, name: "Amit", salary: 60000, department: "HR" },
//   { id: 3, name: "Priya", salary: 75000, department: "IT" },
//   { id: 4, name: "Sneha", salary: 40000, department: "Finance" },
//   { id: 5, name: "Karan", salary: 90000, department: "IT" },
// ];

// const output = employees.filter((emp) => {
//   return emp.salary > 50000

// });

// console.log(output);

// const products = [
//   { name: "Mouse", price: 500, inStock: true },
//   { name: "Keyboard", price: 1200, inStock: true },
//   { name: "Headphones", price: 800, inStock: false },
//   { name: "Monitor", price: 9000, inStock: true },
//   { name: "USB Cable", price: 300, inStock: true }
// ];

// const output = products.filter((prod) => {
//     return prod.inStock === true && prod.price > 1000
    
// })

// console.log(output);

// const users = [
//     { name: "Rahul", age: 22, role: "Admin" },
//     { name: "Amit", age: 17, role: "User" },
//     { name: "Priya", age: 25, role: "User" },
//     { name: "Sneha", age: 30, role: "Admin" },
//     { name: "Karan", age: 19, role: "User" }
// ];

// const output = users.filter((user)=> {
//     return user.age >=18 && user.role === "Admin"
// })

// console.log(output);

// const orders = [
//     { orderId: 101, customer: "Rahul", amount: 1500, status: "Delivered" },
//     { orderId: 102, customer: "Amit", amount: 500, status: "Pending" },
//     { orderId: 103, customer: "Priya", amount: 3000, status: "Delivered" },
//     { orderId: 104, customer: "Sneha", amount: 2500, status: "Cancelled" },
//     { orderId: 105, customer: "Karan", amount: 800, status: "Delivered" }
// ];

// const output = orders.filter((order)=> {
//     return order.status === "Delivered" && order.amount>1000
// })

// console.log(output);

const emp = [
    { name: "Rahul", salary: 50000 },
    { name: "Amit", salary: 60000 },
    { name: "Priya", salary: 75000 },
    { name: "Sneha", salary: 40000 }
];

// const output = emp.reduce((acc,cuv)=> {
//     return acc + cuv.salary
// },0)

// console.log(output);

const output = emp.reduce((acc,curr)=> {
    if(curr.salary>acc.salary) {
        return curr
    }

    return acc;
},emp[0])

console.log(output);