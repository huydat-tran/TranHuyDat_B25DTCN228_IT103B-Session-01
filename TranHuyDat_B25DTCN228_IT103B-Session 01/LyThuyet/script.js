let name = "Đạt";
let name_02 = "Đẹp trai";
let age;
const PI = 3.14;

console.log("Dep trai");
console.log(name);
console.log(name_02);
console.log("Kiểu dữ liệu của biến name là: " + typeof name);
name = 20;
console.log("Kiểu dữ liệu của biến name sau khi thay đổi là: " + typeof name);

let isChecked = true;

console.log("Kiểu dữ liệu của biến isChecked là: " + typeof isChecked);

let fullName = 'sudeptra"';
console.log("Fullname: " + fullName);

alert("Xin chào");
let fullNamePrompt = prompt("Xin chào ");
console.log("Xin chào " + fullNamePrompt);

document.write("Xin chào thằng ngu");

let num1 = "10";
let num2 = 20;
let num3 = 2;
let num4 = "2";

let sum = num1 + num2 + num3 + num4;

console.log(`Tổng 2 số là ${sum} Kiểu dữ lệu của nó là ${typeof sum}`);
let newSum = Number(sum);
console.log(`Tổng 2 số là ${sum} Kiểu dữ lệu của nó là ${typeof newSum}`);
console.log(`Hiệu 2 số là ${num1 - num2}`);
console.log(`Nhân 2 số là ${num1 * num2}`);

console.log(`Tên mới khi viết hoa là: ${name_02.toUpperCase().trim()}`);

console.log(`Chữ số e nằm ở vị trí: ${name_02.charAt(1)}`);

console.log(`Số PI là ${Math.pow(2, 3)}`);
