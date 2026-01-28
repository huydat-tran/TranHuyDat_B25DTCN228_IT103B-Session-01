const currentYear = Number(new Date().getFullYear());

let publishYear = Number(prompt(`Nhập năm xuất bản`));

console.log(`Tuổi sách: ${currentYear - publishYear} năm`);
