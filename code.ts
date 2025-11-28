const students: string[] = [
  "Student1","Student2","Student3","Student4","Student5",
  "Student6","Student7","Student8","Student9","Student10",
  "Student11","Student12","Student13","Student14","Student15",
  "Student16","Student17","Student18","Student19","Student20"
];

let currentPage = 1;
const pageSize = 10;

function showPage(page: number) {
  const start = (page - 1) * pageSize;
  const end = start + pageSize;
  console.log("\nPage:", page);
  console.log(students.slice(start, end));
}

function nextPage() {
  if (currentPage * pageSize < students.length) {
    currentPage++;
    showPage(currentPage);
  }
}

function previousPage() {
  if (currentPage > 1) {
    currentPage--;
    showPage(currentPage);
  }
}

// Initial display
showPage(currentPage);

// Example navigation
nextPage();
previousPage();
