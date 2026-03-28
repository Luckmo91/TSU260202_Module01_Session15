let array = [];

for (let i = 0 ; i<3 ; i++){
    let num = + prompt ("Hãy nhập số nguyên ");
    array.push(num);
}

let sapxep = array[0];

for (let i = 0 ; i < array.length ; i++){
     if ( sapxep < array[i]){
        sapxep = array[i];
        array.unshift(sapxep);
     }
}
console.log(array);