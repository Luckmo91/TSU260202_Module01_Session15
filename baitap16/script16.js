let array = [];

for (let i = 0 ; i<5 ; i++){
    let num = + prompt ("Hãy nhập số nguyên ");
    array.push(num);
}

let findnumber = +prompt("Nhập số tìm kiếm ");

for (let i = 0 ; i < array.length;i++){
    if (findnumber === array[i]){
        alert("Number X is in the array") ;
    } else alert ("Number X is not in the array");
       break ;
}