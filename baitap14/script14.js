let array = [];

for (let i = 0 ; i<5 ; i++){
    let num = + prompt ("Hãy nhập số nguyên ");
    array.push(num);
}
array.reverse();
console.log(array);