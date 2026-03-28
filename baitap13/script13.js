let array = [];

for (let i = 0 ; i < 5 ; i++){
    let num = + prompt ("Hãy nhập  số nguyên ");
    array.push(num);
}
let max = array[0];
let tong = 0;
let trungbinh = 0 ;
for (let i = 0 ; i < array.length ; i++){
    if (array[i] > max) {
        max = array[i];
    }
    tong = tong  + array[i];
    trungbinh = tong / array.length;

}

console.log (array);
console.log (max);
console.log(trungbinh);