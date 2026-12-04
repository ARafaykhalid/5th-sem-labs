const studentJson =
  '[{"name":"Abdul Rafay Khalid","rollNumber":"24BSSW038","marks":85},{"name":"Ali Ahmed","rollNumber":"24BSSW039","marks":79},{"name":"Sara Khan","rollNumber":"24BSSW040","marks":90}]';
const students = JSON.parse(studentJson);
const table = document.getElementById("studentRows");

for (const student of students) {
  const row = table.insertRow();
  row.insertCell().textContent = student.name;
  row.insertCell().textContent = student.rollNumber;
  row.insertCell().textContent = student.marks;
}
