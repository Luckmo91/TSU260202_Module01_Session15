let array = [];
for (let i = 0 ; i<6 ; i++){
    let num = prompt ("Hãy nhập ký tự");
    array.push(num);
}
let dem = 0;

for (let i = 0 ; i < array.length ; i++){
    if (array[i] !== " " && !isNaN (array[i])){
        dem ++ ;
    }

}

console.log(array);

console.log("ký tự số là " + dem);