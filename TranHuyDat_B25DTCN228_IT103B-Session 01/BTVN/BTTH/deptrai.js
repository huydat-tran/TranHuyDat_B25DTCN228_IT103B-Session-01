let bookName = prompt(`Nhập tên sách:`);
let authorName = prompt(`Nhập tên tác giả`);
let publishYear = prompt(`Năm xuất bản`);
let price = prompt(`Nhập giá tiền`);
let quantity = prompt(`Số lượng nhập kho`);
const currentYear = new Date().getFullYear();
let shelfNumber = Math.floor(Math.random() * 10) + 1;

console.log(`--- Phiếu nhập kho ---`);
console.log(
  `Mã sách: ${authorName.toUpperCase().slice(0, 3)}${publishYear}-${Math.floor(Math.random() * 1000) + 1}`,
);
console.log(`Tên sách: ${bookName.toUpperCase()}`);
console.log(`Tác giả: ${authorName.toUpperCase()}`);
console.log(`Năm xuất bản: ${publishYear} năm`);
console.log(`Tuổi sách: ${currentYear - publishYear} năm`);
console.log(`Tổng giá trị: ${price} VNĐ`);
console.log(`Kệ gợi ý: Kệ số ${shelfNumber}`);
