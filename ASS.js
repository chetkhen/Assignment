const STORAGE_KEY = "students_data_v1";

let Student = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

const saveToStorage = () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(Student));
};

const clearInputs = () => {
    document.getElementById('student-id').value = "";
    document.getElementById('first-name').value = "";
    document.getElementById('last-name').value = "";
    document.getElementById('Score').value = "";
};

const Add = () => {
    const student_id = document.getElementById('student-id').value.trim();
    const first_name = document.getElementById('first-name').value.trim();
    const last_name = document.getElementById('last-name').value.trim();
    const Sex = document.getElementById('Sex').value.trim();
    const country = document.getElementById('Country').value.trim();
    const score = document.getElementById('Score').value.trim();

    if (!student_id || !first_name || !last_name || !Sex || !country || !score) {
        Swal.fire({
            icon: "error",
            title: "Please enter all information!",
        });
        return;
    }
    const isDuplicate = Student.some(s =>
        (s.student_id && s.student_id.toLowerCase() === student_id.toLowerCase()) ||
        (s.first_name.toLowerCase() === first_name.toLowerCase() &&
            s.last_name.toLowerCase() === last_name.toLowerCase() &&
            s.Sex.toLowerCase() === Sex.toLowerCase())
    );


    if (isDuplicate) {
        Swal.fire({
            icon: "warning",
            title: "Duplicate data!",
            text: "This student information already exists."
        });
        return;
    }

    Student.push({ student_id, first_name, last_name, Sex, country, score });
    saveToStorage();
    clearInputs();
    //renderTable(Student);

    Swal.fire({
        title: "Add student is success",
        icon: "success",
    });
};



const View = () => {
    renderTable(Student);
};

const renderTable = (data) => {
    const tbody = document.getElementById('student-tbody');
    tbody.innerHTML = "";

    data.forEach((item) => {
        const realIndex = Student.indexOf(item);
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${item.student_id || ""}</td>
            <td>${item.first_name}</td>
            <td>${item.last_name}</td>
            <td>${item.Sex}</td>
            <td>${item.country}</td>
            <td>${item.score}</td>
            <td class="text-center">
                <div class="action-icons">
                    <button type="button" onclick="viewStudent(${realIndex})" class="action-btn action-view" title="View">
                        <i class="bi bi-eye-fill"></i>
                    </button>
                    <button type="button" onclick="editStudent(${realIndex})" class="action-btn action-edit" title="Edit">
                        <i class="bi bi-pencil-square"></i>
                    </button>
                    <button type="button" onclick="deleteStudent(${realIndex})" class="action-btn action-delete" title="Delete">
                        <i class="bi bi-trash3-fill"></i>
                    </button>
                </div>
            </td>
        `;
        tbody.appendChild(tr);
    });
};

const viewStudent = (index) => {
    const s = Student[index];
    if (!s) return;

    Swal.fire({
        title: `${s.first_name} ${s.last_name}`,
        html: `
            <div class="text-start">
                <p><strong>Student ID:</strong> ${s.student_id || ""}</p>
                <p><strong>First name:</strong> ${s.first_name}</p>
                <p><strong>Last name:</strong> ${s.last_name}</p>
                <p><strong>Sex:</strong> ${s.Sex}</p>
                <p><strong>Country:</strong> ${s.country}</p>
                <p><strong>Score:</strong> ${s.score}</p>
            </div>
        `,
        icon: "info"
    });
};

const editStudent = async (index) => {
    const s = Student[index];
    if (!s) return;

    const { value: formValues } = await Swal.fire({
        title: "Edit Student Information",
        html: `
            <input id="swal-student-id" class="swal2-input" placeholder="Student ID" value="${s.student_id || ""}">
            <input id="swal-fname" class="swal2-input" placeholder="First name" value="${s.first_name}">
            <input id="swal-lname" class="swal2-input" placeholder="Last name" value="${s.last_name}">
            <select id="swal-sex" class="swal2-select">
                <option value="Male" ${s.Sex === "Male" ? "selected" : ""}>Male</option>
                <option value="Female" ${s.Sex === "Female" ? "selected" : ""}>Female</option>
            </select>
            <select id="swal-country" class="swal2-select">
                <option value="cambodia" ${s.country === "cambodia" ? "selected" : ""}>cambodia</option>
                <option value="korea" ${s.country === "korea" ? "selected" : ""}>korea</option>
                <option value="japan" ${s.country === "japan" ? "selected" : ""}>japan</option>
                <option value="thai" ${s.country === "thai" ? "selected" : ""}>thai</option>
            </select>
            <input id="swal-score" class="swal2-input" placeholder="Score" value="${s.score}">
        `,
        focusConfirm: false,
        showCancelButton: true,
        confirmButtonText: "Save",
        preConfirm: () => {
            const student_id = document.getElementById("swal-student-id").value.trim();
            const first_name = document.getElementById("swal-fname").value.trim();
            const last_name = document.getElementById("swal-lname").value.trim();
            const Sex = document.getElementById("swal-sex").value.trim();
            const country = document.getElementById("swal-country").value.trim();
            const score = document.getElementById("swal-score").value.trim();

            if (!student_id || !first_name || !last_name || !Sex || !country || !score) {
                Swal.showValidationMessage("Please enter all information!");
                return false;
            }
            const duplicateId = Student.some((student, studentIndex) =>
                studentIndex !== index &&
                student.student_id &&
                student.student_id.toLowerCase() === student_id.toLowerCase()
            );
            if (duplicateId) {
                Swal.showValidationMessage("This Student ID is already in use.");
                return false;
            }
            return { student_id, first_name, last_name, Sex, country, score };
        }
    });

    if (formValues) {
        Student[index] = formValues;
        saveToStorage();
        renderTable(Student);
        Swal.fire({
            icon: "success",
            title: "Updated successfully!"
        });
    }
};

const deleteStudent = async (index) => {
    const s = Student[index];
    if (!s) return;

    const result = await Swal.fire({
        title: "Are you sure?",
        text: `Delete ${s.first_name} ${s.last_name}?`,
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "rgb(175, 33, 33)",
        confirmButtonText: "Yes, delete it!"
    });

    if (result.isConfirmed) {
        Student.splice(index, 1);
        saveToStorage();
        renderTable(Student);
        Swal.fire({
            icon: "success",
            title: "Deleted!",
            text: "Student has been removed."
        });
    }
};

const Search = async () => {
    const { value: firstName } = await Swal.fire({
        title: "Enter first name student to search:",
        input: "text",
        inputLabel: "First name student:",
        showCancelButton: true,
        inputValidator: value => {
            if (!value) return "You need to write something!";
        }
    });

    if (!firstName) return;

    const found = Student.filter(s =>
        s.first_name.toLowerCase().includes(firstName.toLowerCase())
    );

    if (found.length > 0) {
        Swal.fire({
            icon: "success",
            title: "Search success",
            text: `${found.length} student found`
        });
        renderTable(found);
    } else {
        Swal.fire({
            icon: "error",
            title: "Search not found",
            text: `No student named ${firstName}`
        });
    }
};

renderTable(Student);