window.onload = () => setTimeout(() => document.getElementById('loader-wrapper').classList.add('loader-hidden'), 600);

let students = JSON.parse(localStorage.getItem('students')) || [];
let editIndex = -1;

function renderTable() {
    const tableBody = document.getElementById('tableBody');
    tableBody.innerHTML = '';

    students.forEach((student, index) => {
        const markColor = student.marks >= 40 ? '#34d399' : '#f87171';
        tableBody.innerHTML += `
            <tr>
                <td>${student.id}</td>
                <td style="font-weight: 600;">${student.name}</td>
                <td>${student.class}</td>
                <td style="color: ${markColor}; font-weight: 800;">${student.marks}</td>
                <td style="text-align: right;">
                    <button onclick="editStudent(${index})" style="background: rgba(243, 156, 18, 0.1); color: #f39c12; padding: 8px 15px; border: 1px solid rgba(243, 156, 18, 0.2); margin-right: 5px; border-radius: 8px;">Edit</button>
                    <button onclick="deleteStudent(${index})" style="background: rgba(231, 76, 60, 0.1); color: #e74c3c; padding: 8px 15px; border: 1px solid rgba(231, 76, 60, 0.2); border-radius: 8px;">Delete</button>
                </td>
            </tr>`;
    });
    updateAnalytics();
}

function updateAnalytics() {
    const total = students.length;
    const avg = total ? (students.reduce((acc, s) => acc + parseFloat(s.marks), 0) / total).toFixed(1) : 0;
    const highest = total ? Math.max(...students.map(s => parseFloat(s.marks))) : 0;

    document.getElementById('totalCount').innerText = total;
    document.getElementById('avgMarks').innerText = `${avg}%`;
    document.getElementById('topMark').innerText = highest;
}

document.getElementById('studentForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const newStudent = {
        id: document.getElementById('sID').value,
        name: document.getElementById('sName').value,
        class: document.getElementById('sClass').value,
        marks: document.getElementById('sMarks').value
    };

    if (editIndex === -1) {
        students.push(newStudent);
    } else {
        students[editIndex] = newStudent;
        editIndex = -1;
        document.getElementById('submitBtn').innerText = "Save Record";
    }

    localStorage.setItem('students', JSON.stringify(students));
    renderTable();
    e.target.reset();
});

window.editStudent = (index) => {
    const s = students[index];
    document.getElementById('sID').value = s.id;
    document.getElementById('sName').value = s.name;
    document.getElementById('sClass').value = s.class;
    document.getElementById('sMarks').value = s.marks;
    document.getElementById('submitBtn').innerText = "Update Record";
    editIndex = index;
};

window.deleteStudent = (index) => {
    if (confirm("Permanently delete this record?")) {
        students.splice(index, 1);
        localStorage.setItem('students', JSON.stringify(students));
        renderTable();
    }
};

renderTable();