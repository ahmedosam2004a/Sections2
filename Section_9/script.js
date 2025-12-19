// 2 - ARRAY 
//Declare Array
// let arr = new Array();
// arr = [3,'string', {name:'john'}, false];
// let num = [1,2,3,4,5];
// num[0] = 1;
// num[4] = 7;
// num[123] = 1000;
// alert(num.length);
// alert(num);
let fruits =  ['Apple', 'Orange', 'Plum'];
// let x = parseFloat(prompt("Enter number"));
// alert(fruits);
// alert(fruits[0]);
// alert(fruits[1]);
// alert(fruits[2]);

// // The Array can contain different types of items 
// let items = ['Apple', {name:'john'}, true, function() {alert('Hello')}]; 
// alert(items);
// alert(items[1].name);
// arr[3]();

// Change the value of an index 
// fruits[2] = 'Pear';
// // alert(fruits);

// // // Add an item
// // fruits[3] = 'Lemon';
// fruits.push('Watermelon');
// // alert(fruits);
// // fruits.pop()
// // alert(fruits.pop());
// fruits.unshift('Mango');
// // alert(fruits);
// alert(fruits.shift());

// // // The length of the Array
// alert(fruits.length);

// // // pop() --> Delete item from the end and return it, push() --> Add item to the end of the Array
// alert(fruits.pop());
// fruits.push('Mango');
// alert(fruits);

// // loop 
// for(let i = 0; i<fruits.length; i++)
// {
//     alert(fruits[i]);
// }
// let sum = 0;
// for(let i = 0; i<fruits.length; i++)
// {
//     sum += num[i];
// }
// alert(sum);
// for each
for (a of fruits){
    alert(a);
}
