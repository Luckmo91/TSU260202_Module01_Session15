let array = [];

for (let i = 0 ; i<5 ; i++){
    let num = + prompt ("Hãy nhập  số nguyên ");
    array.push(num);
}

let dem = 0 ; 
let tong = 0; 
let max = 0 ;
for (let i = 0 ; i< array.length ; i++){
    if (array[i] > 10){ 
       dem ++;
        tong = array[i];
        max = tong + tong     
    }
}
console.log(array);
console.log(dem);
console.log(max);