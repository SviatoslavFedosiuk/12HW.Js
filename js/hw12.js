// 1
const user = {
    hobby: "swimming",
    premium: true,
}
user.mood = "happy";
user.hobby = "skydiving";
user.premium = false;
const k = Object.keys(user);
for (const i of k) {
    console.log(i, user[i]);
    
}

// 2
const objA = {
    hob: "swimming",
    prem: true,
    vibe: "happy",
    age: 36,
}
const countProps = (obj) => {
    let key = Object.keys(obj);
    return key.length
}
console.log(countProps(objA));

// 3
const employee = {
    Vlad: 43,
    Maks: 34,
    Rostik: 25,
    Nazar: 45,
}
function findBestEmployee(employee) {
    let bestName = "";
    let maxTasks = 0;
    const entries = Object.entries(employee);
    console.log(entries);
    for (const a of entries) {
        if (a[1]>maxTasks) {
            maxTasks = a[1];
            bestName = a[0]
        }
    }
    return `${bestName}: ${maxTasks}`
}
console.log(findBestEmployee(employee));

// 4
const employees = {
    Vlad: 30000,
    Maks: 30000,
    Rostik: 30000,
    Nazar: 30000,
}

function countTotalSalary(employees) {
    let conclusion = 0;
    const ent = Object.entries(employees)
    console.log(ent);
    
    for (const salary of ent) {
        conclusion += salary[1];
    }
    return ` ${conclusion}`
}
console.log(countTotalSalary(employees));

// 5
const products = [
    { name: "Radar", price: 1300, quantity: 4 },
    { name: "Scanner", price: 2700, quantity: 3 },
    { name: "Droid", price: 400, quantity: 7 },
    { name: "Grip", price: 1200, quantity: 9 }
];
function getAllPropValues(arr, prop) {
    const result = [];
    for (const objc of arr) {
        for (const [key, value] of Object.entries(objc)) {
            if (key === prop) {
                result.push(value)
            }
        }
    }
    return result
    
}
console.log(getAllPropValues(products, "name"));



// 6

const  product = [
     { nameProduct: "Radar",   priceProduct: 1300,  },
     { nameProduct: "Scanner", priceProduct: 2700,  },
     { nameProduct: "Droid",   priceProduct: 400,   },
     { nameProduct: "Grip",    priceProduct: 1200,  }
];
 function calculateTotalPrice(amount, productName) {
    for (const produc of product) {
        for (const [key, value] of Object.entries(produc)) {
            
            if (key === "nameProduct" && value === productName) {
                for (const [k, v] of Object.entries(produc)) {
                    if (k === "priceProduct") {
                        const total = v * amount;
                        return `${productName} - ${total}`;
                    }
                }
            }
        }
    }
    return "Product not found";
}

console.log(calculateTotalPrice(4, "Droid"));
 