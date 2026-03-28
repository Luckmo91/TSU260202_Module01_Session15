let arraya = [];
let arrayb = [];
let arrayc = [];
for (let i = 0 ; i<3 ; i++){
    let num = + prompt ("Hãy nhập số nguyên ");
    arraya.push(num);
}

for (let i = 0 ; i<3 ; i++){
    let num = + prompt ("Hãy nhập số nguyên ");
    arrayb.push(num);
}

for (let i = 0; i < arrayb.length; i++) {
    arrayc[i] = arrayb[i];
}
for (let i = 0; i < arraya.length; i++) {
    arrayc[i + 3] = arraya[i];
}

console.log(arraya);
console.log(arrayb);
console.log(arrayc);