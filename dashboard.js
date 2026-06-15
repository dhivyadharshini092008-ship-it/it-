const marksData = [
    { name: "ABHISHEK S", cia1: 85, cia2: 90, rec: 88, total: 87.7, avg: 8.8, grade: "A+", gender: "Male", dob: "12-05-2007" },
    { name: "DESHANIA M", cia1: 78, cia2: 82, rec: 80, total: 80, avg: 8, grade: "A", gender: "Female", dob: "03-09-2007" },
    { name: "ARUN KUMAR G", cia1: 65, cia2: 70, rec: 68, total: 67.7, avg: 6.7, grade: "C+", gender: "Male", dob: "21-11-2006" },
    { name: "DHARANI R", cia1: 92, cia2: 88, rec: 90, total: 90, avg: 9, grade: "A+", gender: "Female", dob: "15-02-2007" },
];

function getGradeClass(grade) {
    if (grade.includes('A')) return 'grade-A';
    if (grade.includes('B')) return 'grade-B';
    return 'grade-C';
}

const tbody = document.getElementById('marksBody');
marksData.forEach(s => {
    tbody.innerHTML += `
    <tr>
      <td>${s.name}</td>
      <td>${s.cia1}</td><td>${s.cia2}</td><td>${s.rec}</td>
      <td>${s.total}</td><td>${s.avg}</td>
      <td class="${getGradeClass(s.grade)}">${s.grade}</td>
      <td>${s.gender}</td><td>${s.dob}</td>
    </tr>`;
});