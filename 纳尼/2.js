// console.log(typeof "123")
// console.log(typeof true)
// console.log(typeof null);
// // console.log(typeof undefined);

// var str1 = "hello"
// var str2 = "relax"
// var bool = false
// console.log(str1 + str2)
// console.log(110 + str1);
// console.log(110 + bool);


// console.log(10 < "100");

// var str3 = "hello,you need to relax,you eyes are tired 10086"
// console.log();
// console.log(str3.match(/\d+/));

// for(var i = 1;i <= 10;i++){
//     console.log(i)
// }

// var str4 = "keep relaxed";
// console.log(str4.indexOf("relaxed"));

// function addnum(a,b){
//     console.log(a+b);
    
// }
// addnum(99,99)

var arr =[1,2,3,4,4,5]
function unique(arr){
    var res =[]
    for(var i = 0;i < arr.length;i++){
        if(res.indexOf(arr[i]) == -1){
            res.push(arr[i])
        }
    }
    return res;
}

function unique2(arr){
    return Array.from(new Set(arr));
}

console.log(unique(arr));
console.log(unique2(arr));

