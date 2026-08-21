
// ========================================
// STUDENT DASHBOARD - VERSION 1
// ========================================


// ----------------------------------------
// Welcome message
// ----------------------------------------

const hour = new Date().getHours();

const heading = document.querySelector(".topbar h1");


if (hour < 12) {

    heading.textContent =
        "Good Morning, Student 👋";

}

else if (hour < 18) {

    heading.textContent =
        "Good Afternoon, Student 👋";

}

else {

    heading.textContent =
        "Good Evening, Student 👋";

}


// ----------------------------------------
// Task checkboxes
// ----------------------------------------

const checkboxes =
    document.querySelectorAll(".task input");


checkboxes.forEach((checkbox) => {

    checkbox.addEventListener("change", () => {

        const task =
            checkbox.parentElement;

        if (checkbox.checked) {

            task.style.opacity = "0.5";

            task.querySelector("h3")
                .style.textDecoration =
                "line-through";

        }

        else {

            task.style.opacity = "1";

            task.querySelector("h3")
                .style.textDecoration =
                "none";

        }

    });

});


// ========================================
// SECTION NAVIGATION
// ========================================


const navItems =
    document.querySelectorAll(
        ".nav-item[data-section]"
    );


const sections =
    document.querySelectorAll(
        ".page-section"
    );



navItems.forEach(
    item => {


        item.addEventListener(
            "click",
            () => {


                const target =
                    item.dataset.section;



                // hide all sections

                sections.forEach(
                    section => {

                        section.classList.remove(
                            "active"
                        );

                    }
                );



                // show selected section

                const selectedSection =
                    document.getElementById(
                        target
                    );


                if(selectedSection){

                    selectedSection.classList.add(
                        "active"
                    );

                }



                // active menu

                navItems.forEach(
                    nav => {

                        nav.classList.remove(
                            "active"
                        );

                    }
                );


                item.classList.add(
                    "active"
                );


            }
        );

    }
);



// show dashboard first

document
    .getElementById("dashboard")
    ?.classList.add("active");

// ========================================
// ATTENDANCE MANAGER
// ========================================


// Elements

const attendanceSubject =
    document.getElementById(
        "attendanceSubject"
    );

const attendanceTotal =
    document.getElementById(
        "attendanceTotal"
    );

const attendanceAttended =
    document.getElementById(
        "attendanceAttended"
    );

const saveAttendanceBtn =
    document.getElementById(
        "saveAttendanceBtn"
    );

const attendanceCards =
    document.getElementById(
        "attendanceCards"
    );

const overallAttendance =
    document.getElementById(
        "overallAttendance"
    );


// Load saved attendance

let attendanceRecords =
    JSON.parse(
        localStorage.getItem(
            "attendanceRecords"
        )
    ) || [];


// ========================================
// Populate Subject Dropdown
// ========================================

function updateAttendanceSubjects() {

    const dropdown =
        document.getElementById(
            "attendanceSubject"
        );


    if (!dropdown) {

        return;

    }


    dropdown.innerHTML = "";


    const defaultOption =
        document.createElement("option");

    defaultOption.value = "";

    defaultOption.textContent =
        "Select Subject";

    dropdown.appendChild(
        defaultOption
    );


    if (subjects.length === 0) {

        const emptyOption =
            document.createElement("option");

        emptyOption.textContent =
            "Add a subject first";

        emptyOption.disabled = true;

        dropdown.appendChild(
            emptyOption
        );

        return;

    }


    subjects.forEach((subject) => {

        const option =
            document.createElement("option");

        option.value =
            subject.name;

        option.textContent =
            subject.name;

        dropdown.appendChild(
            option
        );

    });

}


// ========================================
// Save Attendance
// ========================================

if (saveAttendanceBtn) {

    saveAttendanceBtn.addEventListener(
        "click",
        saveAttendance
    );

}


function saveAttendance() {

    const subject =
        attendanceSubject.value;

    const total =
        Number(
            attendanceTotal.value
        );

    const attended =
        Number(
            attendanceAttended.value
        );


    // Validation

    if (!subject) {

        alert(
            "Please select a subject."
        );

        return;

    }


    if (!total || total < 1) {

        alert(
            "Please enter total classes."
        );

        return;

    }


    if (
        attended < 0 ||
        attended > total
    ) {

        alert(
            "Attended classes cannot be greater than total classes."
        );

        return;

    }


    // Calculate percentage

    const percentage =
        (attended / total) * 100;


    // Check if record already exists

    const existing =
        attendanceRecords.find(
            record =>
                record.subject === subject
        );


    if (existing) {

        existing.total =
            total;

        existing.attended =
            attended;

        existing.percentage =
            Number(
                percentage.toFixed(1)
            );

    }

    else {

        attendanceRecords.push({

            id: Date.now(),

            subject: subject,

            total: total,

            attended: attended,

            percentage:
                Number(
                    percentage.toFixed(1)
                )

        });

    }


    // Save

    localStorage.setItem(

        "attendanceRecords",

        JSON.stringify(
            attendanceRecords
        )

    );


    // Refresh UI


    displayAttendanceRecords();

    updateOverallAttendance();

    updateDashboardAttendance();


    // Clear inputs

    attendanceSubject.value = "";

    attendanceTotal.value = "";

    attendanceAttended.value = "";

}


// ========================================
// Get Attendance Status
// ========================================

function getAttendanceStatus(
    percentage
) {

    if (percentage >= 75) {

        return {

            text: "Safe",

            className: "status-safe",

            messageClass:
                "message-safe"

        };

    }


    if (percentage >= 65) {

        return {

            text: "Warning",

            className: "status-warning",

            messageClass:
                "message-warning"

        };

    }


    return {

        text: "Critical",

        className: "status-danger",

        messageClass:
            "message-danger"

    };

}


// ========================================
// Calculate Attendance Advice
// ========================================

function getAttendanceAdvice(
    total,
    attended,
    percentage
) {

    // Already safe

    if (percentage >= 75) {

        let canMiss = 0;

        let futureTotal = total;


        while (
            (
                attended /
                futureTotal
            ) * 100 >= 75
        ) {

            canMiss++;

            futureTotal++;

        }


        canMiss--;


        if (canMiss <= 0) {

            return "⚠️ Attend your next class to maintain 75% attendance.";

        }


        return `
            ✅ You can miss approximately
            <strong>${canMiss}</strong>
            more class(es) and remain above 75%.
        `;

    }


    // Below 75%

    let classesNeeded = 0;

    let futureTotal = total;

    let futureAttended = attended;


    while (
        (
            futureAttended /
            futureTotal
        ) * 100 < 75
    ) {

        futureAttended++;

        futureTotal++;

        classesNeeded++;


        if (classesNeeded > 1000) {

            break;

        }

    }


    return `
        ⚠️ You need to attend the next
        <strong>${classesNeeded}</strong>
        class(es) to reach 75%.
    `;

}


// ========================================
// Display Attendance Records
// ========================================

function displayAttendanceRecords() {

    if (!attendanceCards) {

        return;

    }


    attendanceCards.innerHTML = "";


    if (
        attendanceRecords.length === 0
    ) {

        attendanceCards.innerHTML = `

            <div class="no-attendance">

                <div class="no-attendance-icon">
                    📊
                </div>

                <h3>
                    No attendance records
                </h3>

                <p>
                    Select a subject above
                    and enter your attendance.
                </p>

            </div>

        `;

        return;

    }


    attendanceRecords.forEach(
        (record) => {

            const card =
                document.createElement(
                    "div"
                );


            const status =
                getAttendanceStatus(
                    record.percentage
                );


            const advice =
                getAttendanceAdvice(
                    record.total,
                    record.attended,
                    record.percentage
                );


            card.className =
                "attendance-card";


            card.innerHTML = `

                <div
                    class="attendance-card-header">

                    <h3>
                        📘 ${record.subject}
                    </h3>

                    <span
                        class="attendance-status
                        ${status.className}">

                        ${status.text}

                    </span>

                </div>


                <div
                    class="attendance-number">

                    ${record.percentage}%

                </div>


                <div
                    class="attendance-count">

                    ${record.attended}
                    /
                    ${record.total}
                    classes attended

                </div>


                <div
                    class="attendance-progress">

                    <div
                        class="attendance-progress-fill"
                        style="
                            width:${Math.min(
                                record.percentage,
                                100
                            )}%;
                        ">

                    </div>

                </div>


                <div
                    class="attendance-message-box
                    ${status.messageClass}">

                    ${advice}

                </div>


<div class="attendance-actions">

    <button
        class="attendance-action attend-btn"
        data-id="${record.id}">

        + Attended

    </button>


    <button
        class="attendance-action miss-btn"
        data-id="${record.id}">

        + Missed

    </button>


    <button
        class="attendance-action edit-attendance"
        data-id="${record.id}">

        ✏️ Edit

    </button>


    <button
        class="attendance-action bunk-calculator"
        data-id="${record.id}">

        🎯 Bunk Calculator

    </button>


    <button
        class="attendance-action delete-attendance"
        data-id="${record.id}">

        🗑 Delete

    </button>

</div>

            `;


            attendanceCards.appendChild(
                card
            );

        }
    );
           setupAttendanceActions();
}

// ========================================
// ATTENDANCE ACTIONS
// ========================================

function setupAttendanceActions() {

    // + ATTENDED
    const attendButtons =
        document.querySelectorAll(".attend-btn");

    attendButtons.forEach((button) => {

        button.addEventListener("click", () => {

            const id =
                Number(button.dataset.id);

            const record =
                attendanceRecords.find(
                    item => item.id === id
                );

            if (!record) {
                return;
            }

            record.total++;
            record.attended++;

            record.percentage =
                Number(
                    (
                        record.attended /
                        record.total *
                        100
                    ).toFixed(1)
                );

            saveAttendanceRecords();

        });

    });


    // + MISSED
    const missButtons =
        document.querySelectorAll(".miss-btn");

    missButtons.forEach((button) => {

        button.addEventListener("click", () => {

            const id =
                Number(button.dataset.id);

            const record =
                attendanceRecords.find(
                    item => item.id === id
                );

            if (!record) {
                return;
            }

            record.total++;

            record.percentage =
                Number(
                    (
                        record.attended /
                        record.total *
                        100
                    ).toFixed(1)
                );

            saveAttendanceRecords();

        });

    });


    // EDIT
    const editButtons =
        document.querySelectorAll(
            ".edit-attendance"
        );

    editButtons.forEach((button) => {

        button.addEventListener("click", () => {

            const id =
                Number(button.dataset.id);

            const record =
                attendanceRecords.find(
                    item => item.id === id
                );

            if (!record) {
                return;
            }

            attendanceSubject.value =
                record.subject;

            attendanceTotal.value =
                record.total;

            attendanceAttended.value =
                record.attended;

            document
                .querySelector(
                    ".attendance-form-card"
                )
                .scrollIntoView({
                    behavior: "smooth"
                });

        });

    });


    // DELETE
    const deleteButtons =
        document.querySelectorAll(
            ".delete-attendance"
        );

    deleteButtons.forEach((button) => {

        button.addEventListener("click", () => {

            const id =
                Number(button.dataset.id);

            const confirmed =
                confirm(
                    "Delete this attendance record?"
                );

            if (!confirmed) {
                return;
            }

            attendanceRecords =
                attendanceRecords.filter(
                    record => record.id !== id
                );

            saveAttendanceRecords();

        });

    });

    // ========================================
// BUNK CALCULATOR
// ========================================

const bunkButtons =
    document.querySelectorAll(
        ".bunk-calculator"
    );


bunkButtons.forEach(
    (button) => {

        button.addEventListener(
            "click",
            () => {

                const id =
                    Number(
                        button.dataset.id
                    );


                const record =
                    attendanceRecords.find(
                        item =>
                            item.id === id
                    );


                if (!record) {

                    return;

                }


                const percentage =
                    (
                        record.attended /
                        record.total
                    ) * 100;


                // =================================
                // Already below 75%
                // =================================

                if (percentage < 75) {

                    let needed = 0;

                    let futureTotal =
                        record.total;

                    let futureAttended =
                        record.attended;


                    while (
                        (
                            futureAttended /
                            futureTotal
                        ) * 100 < 75
                    ) {

                        futureAttended++;

                        futureTotal++;

                        needed++;


                        if (needed > 1000) {

                            break;

                        }

                    }


                    showBunkModal({
    subject: record.subject,
    percentage: percentage,
    type: "need",
    needed: needed
});


                    return;

                }


                // =================================
                // Calculate maximum classes
                // that can be missed
                // =================================

                let canMiss = 0;

                let futureTotal =
                    record.total;


                while (
                    (
                        record.attended /
                        futureTotal
                    ) * 100 >= 75
                ) {

                    canMiss++;

                    futureTotal++;

                }


                canMiss--;


                const afterBunk =
                    (
                        record.attended /
                        (
                            record.total +
                            canMiss
                        )
                    ) * 100;


               showBunkModal({
    subject: record.subject,
    percentage: percentage,
    type: "canMiss",
    canMiss: canMiss,
    afterBunk: afterBunk
});

            }
        );

    }
);

}

// ========================================
// BUNK CALCULATOR MODAL
// ========================================

const bunkModal =
    document.getElementById(
        "bunkModal"
    );


const closeBunkModal =
    document.getElementById(
        "closeBunkModal"
    );


const bunkModalCloseButton =
    document.getElementById(
        "bunkModalCloseButton"
    );


const bunkModalTitle =
    document.getElementById(
        "bunkModalTitle"
    );


const bunkModalSubtitle =
    document.getElementById(
        "bunkModalSubtitle"
    );


const bunkModalResult =
    document.getElementById(
        "bunkModalResult"
    );


// ========================================
// Show Modal
// ========================================

function showBunkModal(data) {

    if (!bunkModal) {

        return;

    }


    bunkModalTitle.textContent =
        data.subject;


    bunkModalSubtitle.textContent =
        "Attendance Bunk Calculator";


    let resultHTML = "";


    // Current attendance

    resultHTML += `

        <div class="bunk-current">

            <div class="bunk-current-label">

                Current Attendance

            </div>

            <div class="bunk-current-number">

                ${data.percentage.toFixed(1)}%

            </div>

        </div>

    `;


    // Below 75%

    if (data.type === "need") {

        resultHTML += `

            <div
                class="
                    bunk-result-box
                    bunk-result-danger
                ">

                ⚠️ Your attendance is below
                the 75% target.

                <br><br>

                You need to attend

                <span class="bunk-highlight">

                    ${data.needed}

                </span>

                more class(es) consecutively
                to reach 75%.

            </div>

        `;

    }


    // Above 75%

    else {

        resultHTML += `

            <div
                class="
                    bunk-result-box
                    bunk-result-safe
                ">

                ✅ You can safely miss

                <span class="bunk-highlight">

                    ${data.canMiss}

                </span>

                more class(es).

                <br><br>

                Your attendance would become

                <strong>

                    ${data.afterBunk.toFixed(1)}%

                </strong>

                after those classes.

            </div>

        `;

    }


    bunkModalResult.innerHTML =
        resultHTML;


    bunkModal.classList.add(
        "show"
    );

}


// ========================================
// Close Modal
// ========================================

function hideBunkModal() {

    if (!bunkModal) {

        return;

    }


    bunkModal.classList.remove(
        "show"
    );

}


if (closeBunkModal) {

    closeBunkModal.addEventListener(
        "click",
        hideBunkModal
    );

}


if (bunkModalCloseButton) {

    bunkModalCloseButton.addEventListener(
        "click",
        hideBunkModal
    );

}


// Close by clicking background

if (bunkModal) {

    bunkModal.addEventListener(
        "click",
        (event) => {

            if (
                event.target === bunkModal
            ) {

                hideBunkModal();

            }

        }
    );

}


// Close with Escape

document.addEventListener(
    "keydown",
    (event) => {

        if (
            event.key === "Escape"
        ) {

            hideBunkModal();

        }

    }
);

// ========================================
// Overall Attendance
// ========================================

function updateOverallAttendance() {

    if (!overallAttendance) {

        return;

    }


    if (
        attendanceRecords.length === 0
    ) {

        overallAttendance.innerHTML = "";

        return;

    }


    let totalClasses = 0;

    let totalAttended = 0;


    attendanceRecords.forEach(
        record => {

            totalClasses +=
                record.total;

            totalAttended +=
                record.attended;

        }
    );


    const overall =
        (
            totalAttended /
            totalClasses
        ) * 100;


    overallAttendance.innerHTML = `

        <div class="overall-card">

            <h2>
                Overall Attendance
            </h2>

            <div class="overall-number">

                ${overall.toFixed(1)}%

            </div>

            <div class="overall-label">

                ${totalAttended}
                /
                ${totalClasses}
                total classes attended

            </div>

        </div>

    `;

}

// ========================================
// Save Attendance Records
// ========================================

function saveAttendanceRecords() {

    localStorage.setItem(

        "attendanceRecords",

        JSON.stringify(
            attendanceRecords
        )

    );


    // Refresh attendance cards

    displayAttendanceRecords();


    // Refresh overall percentage

    updateOverallAttendance();


    // Refresh dashboard percentage

    updateDashboardAttendance();

}


// ========================================
// Update Dashboard Attendance
// ========================================

function updateDashboardAttendance() {

    const statCards =
        document.querySelectorAll(
            ".stat-card"
        );


    if (
        statCards.length === 0 ||
        attendanceRecords.length === 0
    ) {

        return;

    }


    let totalClasses = 0;

    let totalAttended = 0;


    attendanceRecords.forEach(
        record => {

            totalClasses +=
                record.total;

            totalAttended +=
                record.attended;

        }
    );


    const percentage =
        (
            totalAttended /
            totalClasses
        ) * 100;


    const attendanceNumber =
        statCards[0]
            .querySelector("h3");


    if (attendanceNumber) {

        attendanceNumber.textContent =
            percentage.toFixed(1) + "%";

    }

}

// ========================================
// SUBJECT MANAGER
// ========================================


// Get elements

const subjectTitle =
    document.getElementById("subjectTitle");

const teacherName =
    document.getElementById("teacherName");

const roomNumber =
    document.getElementById("roomNumber");

const creditHours =
    document.getElementById("creditHours");

const addSubjectBtn =
    document.getElementById("addSubjectBtn");

const subjectsList =
    document.getElementById("subjectsList");


// Load saved subjects

let subjects =
    JSON.parse(
        localStorage.getItem("subjects")
    ) || [];


// ========================================
// Add Subject
// ========================================

addSubjectBtn.addEventListener(
    "click",
    addSubject
);


function addSubject() {

    const name =
        subjectTitle.value.trim();

    const teacher =
        teacherName.value.trim();

    const room =
        roomNumber.value.trim();

    const credits =
        Number(creditHours.value);


    // Validation

    if (!name) {

        alert(
            "Please enter the subject name."
        );

        return;

    }


    if (!teacher) {

        alert(
            "Please enter the teacher name."
        );

        return;

    }


    if (!room) {

        alert(
            "Please enter the room number."
        );

        return;

    }


    if (!credits || credits < 1) {

        alert(
            "Please enter valid credit hours."
        );

        return;

    }


    // Create subject

    const subject = {

        id: Date.now(),

        name: name,

        teacher: teacher,

        room: room,

        credits: credits

    };


    // Add subject to array

    subjects.push(subject);


    // Save subjects

    localStorage.setItem(
        "subjects",
        JSON.stringify(subjects)
    );


    // Display subjects

    displaySubjects();


      // Update assignment dropdown

        updateAssignmentSubjects();


      // Update attendance dropdown

        updateAttendanceSubjects();

      // Update timetable dropdown

        updateTimetableSubjects();


    // Clear form

    subjectTitle.value = "";

    teacherName.value = "";

    roomNumber.value = "";

    creditHours.value = "";

}


// ========================================
// Display Subjects
// ========================================

function displaySubjects() {

    subjectsList.innerHTML = "";


    if (subjects.length === 0) {

        subjectsList.innerHTML = `

            <div class="no-subjects">

                <div class="no-subjects-icon">
                    📚
                </div>

                <h3>
                    No subjects added yet
                </h3>

                <p>
                    Add your first subject above.
                </p>

            </div>

        `;

        return;

    }


    subjects.forEach((subject) => {

        const card =
            document.createElement("div");


        card.className =
            "subject-card";


        card.innerHTML = `

            <div class="subject-card-header">

                <div class="subject-icon">
                    📘
                </div>

                <button
                    class="delete-subject"
                    data-id="${subject.id}"
                    title="Delete subject">

                    ✕

                </button>

            </div>


            <h3>
                ${subject.name}
            </h3>


            <div class="subject-detail">

                👨‍🏫

                <span>
                    ${subject.teacher}
                </span>

            </div>


            <div class="subject-detail">

                📍

                <span>
                    Room ${subject.room}
                </span>

            </div>


            <span class="subject-credit">

                ⭐ ${subject.credits} Credits

            </span>

        `;


        subjectsList.appendChild(card);

    });


    // Delete buttons

    const deleteButtons =
        document.querySelectorAll(
            ".delete-subject"
        );


    deleteButtons.forEach((button) => {

        button.addEventListener(
            "click",
            () => {

                const id =
                    Number(button.dataset.id);


                subjects =
                    subjects.filter(
                        (subject) =>
                            subject.id !== id
                    );


                localStorage.setItem(
    "subjects",
    JSON.stringify(subjects)
);

displaySubjects();


// Update assignment dropdown

updateAssignmentSubjects();


// Update attendance dropdown

updateAttendanceSubjects();

            }
        );

    });

}


// ========================================
// Load Subjects
// ========================================

displaySubjects();


// ========================================
// Initialize Attendance
// ========================================

updateAttendanceSubjects();

displayAttendanceRecords();

updateOverallAttendance();

updateDashboardAttendance();

// ========================================
// ASSIGNMENT MANAGER
// ========================================


// Elements

const assignmentTitle =
    document.getElementById(
        "assignmentTitle"
    );

const assignmentSubject =
    document.getElementById(
        "assignmentSubject"
    );

const assignmentDate =
    document.getElementById(
        "assignmentDate"
    );

const assignmentPriority =
    document.getElementById(
        "assignmentPriority"
    );

const addAssignmentBtn =
    document.getElementById(
        "addAssignmentBtn"
    );

const assignmentsList =
    document.getElementById(
        "assignmentsList"
    );


// Load assignments

let assignments =
    JSON.parse(
        localStorage.getItem(
            "assignments"
        )
    ) || [];


// Current filter

let currentAssignmentFilter = "all";


// ========================================
// Populate Subject Dropdown
// ========================================

function updateAssignmentSubjects() {

    if (!assignmentSubject) {
        return;
    }


    assignmentSubject.innerHTML = `

        <option value="">
            Select Subject
        </option>

    `;


    subjects.forEach((subject) => {

        const option =
            document.createElement("option");

        option.value = subject.name;

        option.textContent =
            subject.name;

        assignmentSubject.appendChild(
            option
        );

    });

}


// ========================================
// Add Assignment
// ========================================

if (addAssignmentBtn) {

    addAssignmentBtn.addEventListener(
        "click",
        addAssignment
    );

}


function addAssignment() {

    const title =
        assignmentTitle.value.trim();

    const subject =
        assignmentSubject.value;

    const dueDate =
        assignmentDate.value;

    const priority =
        assignmentPriority.value;


    // Validation

    if (!title) {

        alert(
            "Please enter the assignment name."
        );

        return;

    }


    if (!subject) {

        alert(
            "Please select a subject."
        );

        return;

    }


    if (!dueDate) {

        alert(
            "Please select a due date."
        );

        return;

    }


    // Create assignment

    const assignment = {

        id: Date.now(),

        title: title,

        subject: subject,

        dueDate: dueDate,

        priority: priority,

        completed: false

    };


    assignments.push(
        assignment
    );


    saveAssignments();


    displayAssignments();


    // Clear form

    assignmentTitle.value = "";

    assignmentSubject.value = "";

    assignmentDate.value = "";

    assignmentPriority.value = "medium";

}


// ========================================
// Save Assignments
// ========================================

function saveAssignments() {

    localStorage.setItem(

        "assignments",

        JSON.stringify(
            assignments
        )

    );

}


// ========================================
// Date Helpers
// ========================================

function getTodayDate() {

    const today =
        new Date();

    const year =
        today.getFullYear();

    const month =
        String(
            today.getMonth() + 1
        ).padStart(2, "0");

    const day =
        String(
            today.getDate()
        ).padStart(2, "0");

    return `${year}-${month}-${day}`;

}


function formatDate(dateString) {

    const date =
        new Date(
            dateString + "T00:00:00"
        );

    return date.toLocaleDateString(
        "en-IN",
        {
            day: "numeric",
            month: "short",
            year: "numeric"
        }
    );

}


// ========================================
// Check Assignment Status
// ========================================

function isOverdue(assignment) {

    if (assignment.completed) {

        return false;

    }

    return assignment.dueDate <
        getTodayDate();

}


function isToday(assignment) {

    return assignment.dueDate ===
        getTodayDate();

}


// ========================================
// Display Assignments
// ========================================

function displayAssignments() {

    if (!assignmentsList) {
        return;
    }


    assignmentsList.innerHTML = "";


    let filteredAssignments =
        [...assignments];


    // Filter

    if (
        currentAssignmentFilter ===
        "pending"
    ) {

        filteredAssignments =
            filteredAssignments.filter(
                assignment =>
                    !assignment.completed
            );

    }


    if (
        currentAssignmentFilter ===
        "completed"
    ) {

        filteredAssignments =
            filteredAssignments.filter(
                assignment =>
                    assignment.completed
            );

    }


    if (
        currentAssignmentFilter ===
        "overdue"
    ) {

        filteredAssignments =
            filteredAssignments.filter(
                assignment =>
                    isOverdue(
                        assignment
                    )
            );

    }


    // Empty state

    if (
        filteredAssignments.length === 0
    ) {

        assignmentsList.innerHTML = `

            <div class="no-assignments">

                <div class="no-assignments-icon">
                    📝
                </div>

                <h3>
                    No assignments here
                </h3>

                <p>
                    Add an assignment above
                    to get started.
                </p>

            </div>

        `;

        return;

    }


    // Create cards

    filteredAssignments.forEach(
        (assignment) => {

            const card =
                document.createElement(
                    "div"
                );


            card.className =
                "assignment-card";


            if (
                assignment.completed
            ) {

                card.classList.add(
                    "completed"
                );

            }


            // Date status

            let dateClass = "";

            let dateText =
                `📅 Due ${formatDate(
                    assignment.dueDate
                )}`;


            if (
                isOverdue(assignment)
            ) {

                dateClass = "overdue";

                dateText =
                    `⚠️ Overdue • ${formatDate(
                        assignment.dueDate
                    )}`;

            }

            else if (
                isToday(assignment)
            ) {

                dateClass = "today";

                dateText =
                    `🔥 Due Today`;

            }


            // Priority label

            let priorityText =
                "🟡 Medium";


            if (
                assignment.priority ===
                "high"
            ) {

                priorityText =
                    "🔴 High";

            }

            else if (
                assignment.priority ===
                "low"
            ) {

                priorityText =
                    "🟢 Low";

            }


            card.innerHTML = `

                <div class="assignment-top">

                    <div>

                        <div class="assignment-title">

                            ${assignment.title}

                        </div>

                        <div class="assignment-subject">

                            📚 ${assignment.subject}

                        </div>

                    </div>


                    <span
                        class="assignment-priority
                        ${assignment.priority}">

                        ${priorityText}

                    </span>

                </div>


                <div
                    class="assignment-date
                    ${dateClass}">

                    ${dateText}

                </div>


                <div class="assignment-actions">

                    <button
                        class="assignment-action
                        complete-assignment"
                        data-id="${assignment.id}">

                        ${
                            assignment.completed
                            ? "↩ Mark Pending"
                            : "✓ Complete"
                        }

                    </button>


                    <button
                        class="assignment-action
                        delete-assignment"
                        data-id="${assignment.id}">

                        🗑 Delete

                    </button>

                </div>

            `;


            assignmentsList.appendChild(
                card
            );

        }
    );


    setupAssignmentActions();

}


// ========================================
// Assignment Actions
// ========================================

function setupAssignmentActions() {


    const completeButtons =
        document.querySelectorAll(
            ".complete-assignment"
        );


    completeButtons.forEach(
        (button) => {

            button.addEventListener(
                "click",
                () => {

                    const id =
                        Number(
                            button.dataset.id
                        );


                    const assignment =
                        assignments.find(
                            item =>
                                item.id === id
                        );


                    if (assignment) {

                        assignment.completed =
                            !assignment.completed;

                    }


                    saveAssignments();

                    displayAssignments();

                    updatePendingTaskCount();

                }
            );

        }
    );


    const deleteButtons =
        document.querySelectorAll(
            ".delete-assignment"
        );


    deleteButtons.forEach(
        (button) => {

            button.addEventListener(
                "click",
                () => {

                    const id =
                        Number(
                            button.dataset.id
                        );


                    assignments =
                        assignments.filter(
                            assignment =>
                                assignment.id !== id
                        );


                    saveAssignments();

                    displayAssignments();

                    updatePendingTaskCount();

                }
            );

        }
    );

}


// ========================================
// Assignment Filters
// ========================================

const assignmentFilters =
    document.querySelectorAll(
        ".assignment-filter"
    );


assignmentFilters.forEach(
    (button) => {

        button.addEventListener(
            "click",
            () => {

                assignmentFilters
                    .forEach(
                        filter => {

                            filter.classList
                                .remove(
                                    "active"
                                );

                        }
                    );


                button.classList.add(
                    "active"
                );


                currentAssignmentFilter =
                    button.dataset.filter;


                displayAssignments();

            }
        );

    }
);


// ========================================
// Update Pending Tasks Number
// ========================================

function updatePendingTaskCount() {

    const pending =
        assignments.filter(
            assignment =>
                !assignment.completed
        ).length;


    const statCards =
        document.querySelectorAll(
            ".stat-card"
        );


    // Second card = Pending Tasks

    if (
        statCards.length >= 2
    ) {

        const number =
            statCards[1]
                .querySelector("h3");


        if (number) {

            number.textContent =
                pending;

        }

    }

}


// ========================================
// Initialize Assignment Manager
// ========================================

updateAssignmentSubjects();

displayAssignments();

updatePendingTaskCount();

// ========================================
// TIMETABLE MANAGER
// ========================================


// Elements

const timetableSubject =
    document.getElementById(
        "timetableSubject"
    );

const timetableDay =
    document.getElementById(
        "timetableDay"
    );

const timetableStart =
    document.getElementById(
        "timetableStart"
    );

const timetableEnd =
    document.getElementById(
        "timetableEnd"
    );

const timetableRoom =
    document.getElementById(
        "timetableRoom"
    );

const addTimetableBtn =
    document.getElementById(
        "addTimetableBtn"
    );

const timetableGrid =
    document.getElementById(
        "timetableGrid"
    );


// Load timetable

let timetable =
    JSON.parse(
        localStorage.getItem(
            "timetable"
        )
    ) || [];


// ========================================
// Populate Subject Dropdown
// ========================================

function updateTimetableSubjects() {

    if (!timetableSubject) {

        return;

    }


    timetableSubject.innerHTML = "";


    const defaultOption =
        document.createElement(
            "option"
        );

    defaultOption.value = "";

    defaultOption.textContent =
        "Select Subject";

    timetableSubject.appendChild(
        defaultOption
    );


    if (subjects.length === 0) {

        const emptyOption =
            document.createElement(
                "option"
            );

        emptyOption.textContent =
            "Add a subject first";

        emptyOption.disabled = true;

        timetableSubject.appendChild(
            emptyOption
        );

        return;

    }


    subjects.forEach(
        (subject) => {

            const option =
                document.createElement(
                    "option"
                );

            option.value =
                subject.name;

            option.textContent =
                subject.name;

            timetableSubject.appendChild(
                option
            );

        }
    );

}


// ========================================
// Add Class
// ========================================

if (addTimetableBtn) {

    addTimetableBtn.addEventListener(
        "click",
        addTimetableClass
    );

}


function addTimetableClass() {

    const subject =
        timetableSubject.value;

    const day =
        timetableDay.value;

    const start =
        timetableStart.value;

    const end =
        timetableEnd.value;

    const room =
        timetableRoom.value.trim();


    // Validation

    if (!subject) {

        alert(
            "Please select a subject."
        );

        return;

    }


    if (!day) {

        alert(
            "Please select a day."
        );

        return;

    }


    if (!start || !end) {

        alert(
            "Please select start and end time."
        );

        return;

    }


    if (start >= end) {

        alert(
            "End time must be after start time."
        );

        return;

    }


    if (!room) {

        alert(
            "Please enter the room."
        );

        return;

    }


    // Find subject information

    const selectedSubject =
        subjects.find(
            item =>
                item.name === subject
        );


    // Create timetable entry

    const classItem = {

        id: Date.now(),

        subject: subject,

        teacher:
            selectedSubject
                ? selectedSubject.teacher
                : "",

        day: day,

        start: start,

        end: end,

        room: room

    };


    timetable.push(
        classItem
    );


    // Save

    saveTimetable();


    // Clear form

    timetableSubject.value = "";

    timetableDay.value = "Monday";

    timetableStart.value = "";

    timetableEnd.value = "";

    timetableRoom.value = "";

}


// ========================================
// Save Timetable
// ========================================

function saveTimetable() {

    localStorage.setItem(

        "timetable",

        JSON.stringify(
            timetable
        )

    );


    displayTimetable();

    displayTodaysClasses();

}


// ========================================
// Format Time
// ========================================

function formatTimetableTime(
    time
) {

    const [hours, minutes] =
        time.split(":");


    const date =
        new Date();


    date.setHours(
        Number(hours)
    );

    date.setMinutes(
        Number(minutes)
    );


    return date.toLocaleTimeString(
        "en-IN",
        {
            hour: "numeric",
            minute: "2-digit"
        }
    );

}


// ========================================
// Display Timetable
// ========================================

function displayTimetable() {

    if (!timetableGrid) {

        return;

    }


    timetableGrid.innerHTML = "";


    const days = [

        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday"

    ];


    // Get today's day

    const today =
        new Date()
            .toLocaleDateString(
                "en-US",
                {
                    weekday: "long"
                }
            );


    days.forEach(
        (day) => {

            const dayColumn =
                document.createElement(
                    "div"
                );


            dayColumn.className =
                "timetable-day";


            // Highlight today

            if (day === today) {

                dayColumn.classList.add(
                    "today"
                );

            }


            dayColumn.innerHTML = `

                <div
                    class="timetable-day-header">

                    ${day}

                </div>

            `;


            // Get classes for this day

            const dayClasses =
                timetable
                    .filter(
                        item =>
                            item.day === day
                    )
                    .sort(
                        (a, b) =>
                            a.start.localeCompare(
                                b.start
                            )
                    );


            if (
                dayClasses.length === 0
            ) {

                dayColumn.innerHTML += `

                    <div
                        class="timetable-empty">

                        No classes

                    </div>

                `;

            }


            dayClasses.forEach(
                (classItem) => {

                    const classCard =
                        document.createElement(
                            "div"
                        );


                    classCard.className =
                        "timetable-class";


                    classCard.innerHTML = `

                        <div
                            class="
                                timetable-class-time">

                            🕐
                            ${formatTimetableTime(
                                classItem.start
                            )}
                            -
                            ${formatTimetableTime(
                                classItem.end
                            )}

                        </div>


                        <div
                            class="
                                timetable-class-subject">

                            📘
                            ${classItem.subject}

                        </div>


                        <div
                            class="
                                timetable-class-teacher">

                            👨‍🏫
                            ${classItem.teacher}

                        </div>


                        <div
                            class="
                                timetable-class-room">

                            🚪
                            Room ${classItem.room}

                        </div>


                        <div
                            class="timetable-actions">

                            <button
                                class="
                                    timetable-action
                                    edit-timetable"
                                data-id="${classItem.id}">

                                ✏️ Edit

                            </button>


                            <button
                                class="
                                    timetable-action
                                    delete-timetable"
                                data-id="${classItem.id}">

                                🗑 Delete

                            </button>

                        </div>

                    `;


                    dayColumn.appendChild(
                        classCard
                    );

                }
            );


            timetableGrid.appendChild(
                dayColumn
            );

        }
    );


    setupTimetableActions();

}


// ========================================
// Timetable Actions
// ========================================

function setupTimetableActions() {


    // Delete

    const deleteButtons =
        document.querySelectorAll(
            ".delete-timetable"
        );


    deleteButtons.forEach(
        (button) => {

            button.addEventListener(
                "click",
                () => {

                    const id =
                        Number(
                            button.dataset.id
                        );


                    const confirmed =
                        confirm(
                            "Delete this class?"
                        );


                    if (!confirmed) {

                        return;

                    }


                    timetable =
                        timetable.filter(
                            item =>
                                item.id !== id
                        );


                    saveTimetable();

                }
            );

        }
    );


    // Edit

    const editButtons =
        document.querySelectorAll(
            ".edit-timetable"
        );


    editButtons.forEach(
        (button) => {

            button.addEventListener(
                "click",
                () => {

                    const id =
                        Number(
                            button.dataset.id
                        );


                    const classItem =
                        timetable.find(
                            item =>
                                item.id === id
                        );


                    if (!classItem) {

                        return;

                    }


                    // Fill form

                    timetableSubject.value =
                        classItem.subject;

                    timetableDay.value =
                        classItem.day;

                    timetableStart.value =
                        classItem.start;

                    timetableEnd.value =
                        classItem.end;

                    timetableRoom.value =
                        classItem.room;


                    // Remove old entry

                    timetable =
                        timetable.filter(
                            item =>
                                item.id !== id
                        );


                    localStorage.setItem(

                        "timetable",

                        JSON.stringify(
                            timetable
                        )

                    );


                    // Scroll to form

                    const form =
                        document.querySelector(
                            ".timetable-form-card"
                        );


                    if (form) {

                        form.scrollIntoView({
                            behavior: "smooth"
                        });

                    }


                    displayTimetable();

                }
            );

        }
    );

}


// ========================================
// Initialize Timetable
// ========================================

updateTimetableSubjects();

displayTimetable();


displayTodaysClasses();

// ========================================
// STUDY TIMER
// ========================================

let timerInterval = null;

let timerSecondsRemaining = 25 * 60;

let totalTimerSeconds = 25 * 60;

let timerMode = "focus";

let sessionsCompleted =
    Number(
        localStorage.getItem(
            "studySessionsCompleted"
        )
    ) || 0;

const FOCUS_TIME =  25 * 60;

const BREAK_TIME = 5 * 60;


// ========================================
// TIMER ELEMENTS
// ========================================

const timerMinutes =
    document.getElementById(
        "timerMinutes"
    );

const timerSeconds =
    document.getElementById(
        "timerSeconds"
    );

const timerStatus =
    document.getElementById(
        "timerStatus"
    );

const startTimerBtn =
    document.getElementById(
        "startTimerBtn"
    );

const pauseTimerBtn =
    document.getElementById(
        "pauseTimerBtn"
    );

const resetTimerBtn =
    document.getElementById(
        "resetTimerBtn"
    );

const focusModeBtn =
    document.getElementById(
        "focusModeBtn"
    );

const breakModeBtn =
    document.getElementById(
        "breakModeBtn"
    );

const sessionCount =
    document.getElementById(
        "sessionCount"
    );

const studyTimerCard =
    document.getElementById(
        "studyTimerCard"
    );


// ========================================
// UPDATE TIMER DISPLAY
// ========================================

function updateTimerDisplay() {

    if (
        !timerMinutes ||
        !timerSeconds
    ) {

        return;

    }


    const minutes =
        Math.floor(
            timerSecondsRemaining / 60
        );


    const seconds =
        timerSecondsRemaining % 60;


    timerMinutes.textContent =
        String(minutes).padStart(
            2,
            "0"
        );


    timerSeconds.textContent =
        String(seconds).padStart(
            2,
            "0"
        );

}


// ========================================
// START TIMER
// ========================================

function startStudyTimer() {

    if (timerInterval) {

        return;

    }


    timerStatus.textContent =
        timerMode === "focus"
            ? "Focus time — stay productive!"
            : "Take a short break.";


    timerInterval =
        setInterval(
            () => {

                if (
                    timerSecondsRemaining > 0
                ) {

                    timerSecondsRemaining--;

                    updateTimerDisplay();

                    updateTimerCircle();

                    saveTimerState();

                    return;

                }


                finishTimer();

            },
            1000
        );

saveTimerState();
}


// ========================================
// PAUSE TIMER
// ========================================

function pauseStudyTimer() {

    clearInterval(
        timerInterval
    );


    timerInterval = null;


    timerStatus.textContent =
        "Timer paused.";

     saveTimerState();

}


// ========================================
// RESET TIMER
// ========================================

function resetStudyTimer() {

    clearInterval(
        timerInterval
    );


    timerInterval = null;


    timerSecondsRemaining =
        timerMode === "focus"
            ? FOCUS_TIME
            : BREAK_TIME;


    timerStatus.textContent =
        "Ready to focus";


    updateTimerDisplay();

    updateTimerCircle();

    saveTimerState();
}


// ========================================
// FINISH TIMER
// ========================================

function finishTimer() {

    clearInterval(
        timerInterval
    );


    timerInterval = null;


    if (timerMode === "focus") {

    sessionsCompleted++;


    localStorage.setItem(
        "studySessionsCompleted",
        sessionsCompleted
    );


    if (sessionCount) {

        sessionCount.textContent =
            sessionsCompleted;

    }


        timerMode = "break";

        timerSecondsRemaining =
            BREAK_TIME;


        timerStatus.textContent =
            "Focus session complete! Time for a break.";

        updateTimerModeButtons();

        updateTimerDisplay();

        updateTimerCircle();

    } else {

        timerMode = "focus";

        timerSecondsRemaining =
            FOCUS_TIME;


        timerStatus.textContent =
            "Break finished. Ready to focus again!";

        updateTimerModeButtons();

        updateTimerDisplay();

        updateTimerCircle();

    }

}

// ========================================
// RESTORE STUDY TIMER
// ========================================

function restoreTimerState() {

    const saved =
        localStorage.getItem(
            "studyTimerState"
        );


    if (!saved) {

        return;

    }


    try {

        const state =
            JSON.parse(saved);


        timerMode =
            state.mode || "focus";


        totalTimerSeconds =
            Number(
                state.totalSeconds
            ) ||
            (
                timerMode === "focus"
                    ? FOCUS_TIME
                    : BREAK_TIME
            );


        let savedSeconds =
            Number(
                state.secondsRemaining
            );


        // Calculate how much time passed
        // since the timer was saved.

        if (
            state.running &&
            state.savedAt
        ) {

            const elapsedSeconds =
                Math.floor(
                    (
                        Date.now() -
                        Number(state.savedAt)
                    ) / 1000
                );


            savedSeconds -=
                elapsedSeconds;

        }


        // Timer finished while page
        // was closed.

        if (savedSeconds <= 0) {

            timerSecondsRemaining = 0;

            updateTimerDisplay();

            updateTimerCircle();

            finishTimer();

            return;

        }


        timerSecondsRemaining =
            savedSeconds;


        updateTimerDisplay();

        updateTimerModeButtons();

        updateTimerCircle();


        if (sessionCount) {

            sessionCount.textContent =
                sessionsCompleted;

        }


    } catch (error) {

        console.error(
            "Could not restore timer:",
            error
        );

    }

}

// ========================================
// CHANGE TIMER MODE
// ========================================

function setTimerMode(mode) {

    clearInterval(
        timerInterval
    );


    timerInterval = null;


    timerMode = mode;


    timerSecondsRemaining =
        mode === "focus"
            ? FOCUS_TIME
            : BREAK_TIME;


    timerStatus.textContent =
        mode === "focus"
            ? "Ready to focus"
            : "Ready for a break";

    totalTimerSeconds =
        mode === "focus"
        ? FOCUS_TIME
        : BREAK_TIME;

    updateTimerCircle();

    updateTimerModeButtons();

    updateTimerDisplay();

    if (sessionCount) {

    sessionCount.textContent =
        sessionsCompleted;

}
}


// ========================================
// UPDATE MODE BUTTONS
// ========================================

function updateTimerModeButtons() {

    if (
        !focusModeBtn ||
        !breakModeBtn
    ) {

        return;

    }


    focusModeBtn.classList.toggle(
        "active",
        timerMode === "focus"
    );


    breakModeBtn.classList.toggle(
        "active",
        timerMode === "break"
    );

}


// ========================================
// BUTTON EVENTS
// ========================================

if (startTimerBtn) {

    startTimerBtn.addEventListener(
        "click",
        startStudyTimer
    );

}


if (pauseTimerBtn) {

    pauseTimerBtn.addEventListener(
        "click",
        pauseStudyTimer
    );

}


if (resetTimerBtn) {

    resetTimerBtn.addEventListener(
        "click",
        resetStudyTimer
    );

}


if (focusModeBtn) {

    focusModeBtn.addEventListener(
        "click",
        () => {

            setTimerMode(
                "focus"
            );

        }
    );

}


if (breakModeBtn) {

    breakModeBtn.addEventListener(
        "click",
        () => {

            setTimerMode(
                "break"
            );

        }
    );

}

if (studyTimerCard) {

    studyTimerCard.classList.toggle(
        "focus-mode",
        timerMode === "focus"
    );


    studyTimerCard.classList.toggle(
        "break-mode",
        timerMode === "break"
    );

}


// Initial display

updateTimerDisplay();

updateTimerModeButtons();

// ========================================
// UPDATE TIMER CIRCLE
// ========================================

function updateTimerCircle() {

    const circle =
        document.querySelector(
            ".timer-circle"
        );


    if (!circle) {

        return;

    }


    const percentage =
        (
            timerSecondsRemaining /
            totalTimerSeconds
        ) * 100;


    const circleColor =
    timerMode === "focus"
        ? "#4f46e5"
        : "#22c55e";


    circle.style.background =
        `conic-gradient(
         ${circleColor} ${percentage}%,
             #eeeeee ${percentage}%
    )`;

}

// ========================================
// SAVE STUDY TIMER STATE
// ========================================

function saveTimerState() {

    localStorage.setItem(
        "studyTimerState",
        JSON.stringify({
            secondsRemaining:
                timerSecondsRemaining,

            mode:
                timerMode,

            totalSeconds:
                totalTimerSeconds,

            running:
                timerInterval !== null,

            savedAt:
                Date.now()
        })
    );

}

// ========================================
// RESTORE SAVED TIMER
// ========================================

restoreTimerState();

// ========================================
// GET CLASS STATUS
// ========================================

function getClassStatus(start, end) {

    const now = new Date();


    const [startHour, startMinute] =
        start.split(":").map(Number);

    const [endHour, endMinute] =
        end.split(":").map(Number);


    const startTime =
        new Date();

    startTime.setHours(
        startHour,
        startMinute,
        0,
        0
    );


    const endTime =
        new Date();

    endTime.setHours(
        endHour,
        endMinute,
        0,
        0
    );


    // Before class

    if (now < startTime) {

        return {
            text: "Upcoming",
            className: "upcoming"
        };

    }


    // During class

    if (
        now >= startTime &&
        now <= endTime
    ) {

        return {
            text: "Now",
            className: "current"
        };

    }


    // After class

    return {
        text: "Completed",
        className: "completed"
    };

}

// ========================================
// DISPLAY TODAY'S CLASSES
// ========================================

function displayTodaysClasses() {

    const container =
        document.getElementById(
            "todaysClassesList"
        );


    if (!container) {

        return;

    }


    container.innerHTML = "";


    // Get today's day

    const today =
        new Date().toLocaleDateString(
            "en-US",
            {
                weekday: "long"
            }
        );


    // Get today's classes

    const todaysClasses =
        timetable.filter(
            (item) =>
                item.day === today
        );

    const countElement =
    document.getElementById(
        "todayClassesCount"
    );


if (countElement) {

    countElement.textContent =
        todaysClasses.length;

}


    // Sort by start time

    todaysClasses.sort(
        (a, b) =>
            a.start.localeCompare(
                b.start
            )
    );


    // No classes today

    if (
        todaysClasses.length === 0
    ) {

        container.innerHTML = `

            <div class="no-today-classes">

                <div class="no-class-icon">
                    🎉
                </div>

                <h3>
                    No classes today
                </h3>

                <p>
                    Enjoy your free time!
                </p>

            </div>

        `;

        return;

    }


    // Create today's classes

    todaysClasses.forEach(
        (classItem) => {

            const classElement =
                document.createElement(
                    "div"
                );


            classElement.className =
                "class-item";


            const status =
               getClassStatus(
               classItem.start,
                classItem.end
            );


            classElement.innerHTML = `

                <div class="class-time">

                    ${formatTimetableTime(
                        classItem.start
                    )}

                </div>


                <div class="class-info">

                    <h3>

                        ${classItem.subject}

                    </h3>


                    <p>

                        📍 Room
                        ${classItem.room || "Not specified"}

                    </p>

                </div>


                <span
                   class="class-status ${status.className}">

                    ${status.text}

                </span>

            `;


            container.appendChild(
                classElement
            );

        }
    );

}
// ========================================
// AUTO UPDATE TODAY'S CLASS STATUS
// ========================================

setInterval(
    () => {

        displayTodaysClasses();

    },
    60000
);

// ========================================
// EXAM MANAGER
// ========================================

let exams =
    JSON.parse(
        localStorage.getItem(
            "exams"
        )
    ) || [];
let editingExamId = null;

const examName =
    document.getElementById(
        "examName"
    );

const examSubject =
    document.getElementById(
        "examSubject"
    );

const examDate =
    document.getElementById(
        "examDate"
    );

const examTime =
    document.getElementById(
        "examTime"
    );

const examRoom =
    document.getElementById(
        "examRoom"
    );

const examDuration =
    document.getElementById(
        "examDuration"
    );

const addExamBtn =
    document.getElementById(
        "addExamBtn"
    );

const examsList =
    document.getElementById(
        "examsList"
    );

// ========================================
// UPDATE EXAM SUBJECTS
// ========================================

function updateExamSubjects() {

    if (!examSubject) {

        return;

    }


    examSubject.innerHTML = `

        <option value="">
            Select Subject
        </option>

    `;


    subjects.forEach(
        (subject) => {

            const option =
                document.createElement(
                    "option"
                );


            option.value =
                subject.name;


            option.textContent =
                subject.name;


            examSubject.appendChild(
                option
            );

        }
    );

}

// ========================================
// UPDATE NOTE SUBJECTS
// ========================================

function updateNoteSubjects() {

    const noteSubject =
        document.getElementById(
            "noteSubject"
        );


    if (!noteSubject) {

        return;

    }


    noteSubject.innerHTML = `

        <option value="">
            Select Subject
        </option>

    `;


    subjects.forEach(
        (subject) => {

            const option =
                document.createElement(
                    "option"
                );


            option.value =
                subject.name;


            option.textContent =
                subject.name;


            noteSubject.appendChild(
                option
            );

        }
    );

}

// ========================================
// NOTES ELEMENTS
// ========================================

const noteTitle =
    document.getElementById(
        "noteTitle"
    );


const noteSubject =
    document.getElementById(
        "noteSubject"
    );


const noteContent =
    document.getElementById(
        "noteContent"
    );


const saveNoteBtn =
    document.getElementById(
        "saveNoteBtn"
    );


const notesList =
    document.getElementById(
        "notesList"
    );


const notesCount =
    document.getElementById(
        "notesCount"
    );

let editingNoteId = null;

const noteSearch =
    document.getElementById(
        "noteSearch"
    );


    let notes =
    JSON.parse(
        localStorage.getItem(
            "studyNotes"
        )
    ) || [];


 // ========================================
// ADD NOTE
// ========================================

function addNote() {

    const title =
        noteTitle.value.trim();


    const subject =
        noteSubject.value;


    const content =
        noteContent.value.trim();



    if (!title) {

        alert(
            "Please enter note title."
        );

        return;

    }


    if (!subject) {

        alert(
            "Please select subject."
        );

        return;

    }


    if (!content) {

        alert(
            "Please write your note."
        );

        return;

    }



 // ========================================
// EDIT EXISTING NOTE
// ========================================

if (
    editingNoteId !== null
) {

    const note =
        notes.find(
            (item) =>
                item.id ===
                editingNoteId
        );


    if (note) {

        note.title =
            title;

        note.subject =
            subject;

        note.content =
            content;

    }


    editingNoteId =
        null;


    saveNoteBtn.textContent =
        "➕ Save Note";

}


// ========================================
// CREATE NEW NOTE
// ========================================

else {

    const note = {

        id:
            Date.now(),

        title:
            title,

        subject:
            subject,

        content:
            content,

        createdAt:
            new Date()
                .toLocaleDateString()

    };


    notes.push(note);

}



    localStorage.setItem(
        "studyNotes",
        JSON.stringify(
            notes
        )
    );


    displayNotes();


    noteTitle.value = "";

    noteSubject.value = "";

    noteContent.value = "";

}


// ========================================
// DISPLAY NOTES
// ========================================

function displayNotes() {

    if (!notesList) {

        return;

    }


    notesList.innerHTML = "";


    const searchTerm =
        noteSearch
            ? noteSearch.value
                .trim()
                .toLowerCase()
            : "";


    const filteredNotes =
        notes.filter(
            (note) => {

                return (

                    note.title
                        .toLowerCase()
                        .includes(
                            searchTerm
                        )

                    ||

                    note.subject
                        .toLowerCase()
                        .includes(
                            searchTerm
                        )

                    ||

                    note.content
                        .toLowerCase()
                        .includes(
                            searchTerm
                        )

                );

            }
        );


    // ========================================
    // NO NOTES
    // ========================================

    if (
        filteredNotes.length === 0
    ) {

        notesList.innerHTML = `

            <div class="notes-empty">

                <div class="notes-empty-icon">
                    📝
                </div>

                <h3>
                    ${
                        searchTerm
                            ? "No notes found"
                            : "No notes yet"
                    }
                </h3>

                <p>
                    ${
                        searchTerm
                            ? "Try another search."
                            : "Create your first study note above."
                    }
                </p>

            </div>

        `;

    }


    // ========================================
    // DISPLAY NOTES
    // ========================================

    filteredNotes.forEach(
        (note) => {

            const card =
                document.createElement(
                    "article"
                );


            card.className =
                "note-card";


            card.innerHTML = `

                <div class="note-card-top">

                    <div class="note-card-icon">
                        📝
                    </div>


                    <div class="note-card-actions">

                        <button
                            class="edit-note"
                            data-id="${note.id}"
                            title="Edit note">

                            ✏️

                        </button>


                        <button
                            class="delete-note"
                            data-id="${note.id}"
                            title="Delete note">

                            🗑️

                        </button>

                    </div>

                </div>


                <h3 class="note-card-title">

                    ${note.title}

                </h3>


                <span class="note-card-subject">

                    📚 ${note.subject}

                </span>


                <p class="note-card-content">

                    ${note.content}

                </p>


                <div class="note-card-footer">

                    <span>
                        📅 ${note.createdAt}
                    </span>

                </div>

            `;


            notesList.appendChild(
                card
            );

        }
    );


    if (notesCount) {

        notesCount.textContent =
            `${notes.length} Notes`;

    }

}

// ========================================
// NOTE EDIT / DELETE ACTIONS
// ========================================

if (notesList) {

    notesList.addEventListener(
        "click",
        (event) => {


            // ========================================
            // EDIT NOTE
            // ========================================

            const editButton =
                event.target.closest(
                    ".edit-note"
                );


            if (editButton) {

                const id =
                    Number(
                        editButton.dataset.id
                    );


                const note =
                    notes.find(
                        (item) =>
                            item.id === id
                    );


                if (!note) {

                    return;

                }


                editingNoteId =
                    id;


                noteTitle.value =
                    note.title;


                noteSubject.value =
                    note.subject;


                noteContent.value =
                    note.content;


                saveNoteBtn.textContent =
                    "💾 Save Changes";


                document
                    .querySelector(
                        ".notes-form-card"
                    )
                    ?.scrollIntoView({
                        behavior: "smooth",
                        block: "start"
                    });


                return;

            }



            // ========================================
            // DELETE NOTE
            // ========================================

            const deleteButton =
                event.target.closest(
                    ".delete-note"
                );


            if (!deleteButton) {

                return;

            }


            const id =
                Number(
                    deleteButton.dataset.id
                );


            noteToDelete = id;

            openDeleteNoteModal();

        }
    );

}

// ========================================
// DELETE NOTE MODAL
// ========================================

function openDeleteNoteModal() {

    const modal =
        document.getElementById(
            "deleteNoteModal"
        );


    if (modal) {

        modal.classList.add(
            "show"
        );

    }

}



function closeDeleteNoteModal() {

    const modal =
        document.getElementById(
            "deleteNoteModal"
        );


    if (modal) {

        modal.classList.remove(
            "show"
        );

    }


    noteToDelete = null;

}



// ========================================
// CONFIRM DELETE NOTE
// ========================================

const confirmDeleteNote =
    document.getElementById(
        "confirmDeleteNote"
    );



if (confirmDeleteNote) {

    confirmDeleteNote.addEventListener(
        "click",
        () => {

            console.log(
                "Delete clicked"
            );

        }
    );

}

if (confirmDeleteNote) {

    confirmDeleteNote.addEventListener(
        "click",
        () => {


            if (
                noteToDelete === null
            ) {

                return;

            }


            notes =
                notes.filter(
                    (note) =>
                        note.id !==
                        noteToDelete
                );


            localStorage.setItem(
                "studyNotes",
                JSON.stringify(
                    notes
                )
            );


            displayNotes();


            closeDeleteNoteModal();


        }
    );

}



// ========================================
// CANCEL DELETE NOTE
// ========================================

const cancelDeleteNote =
    document.getElementById(
        "cancelDeleteNote"
    );


if (cancelDeleteNote) {

    cancelDeleteNote.addEventListener(
        "click",
        closeDeleteNoteModal
    );

}

// ========================================
// SAVE NOTE BUTTON
// ========================================

if (saveNoteBtn) {

    saveNoteBtn.addEventListener(
        "click",
        addNote
    );

}


// ========================================
// ADD / EDIT EXAM
// ========================================

function addExam() {

    const name =
        examName.value.trim();

    const subject =
        examSubject.value;

    const date =
        examDate.value;

    const time =
        examTime.value;

    const room =
        examRoom.value.trim();

    const duration =
        examDuration.value.trim();

    const deleteExamModal =
    document.getElementById(
        "deleteExamModal"
    );


    const cancelDeleteExam =
    document.getElementById(
        "cancelDeleteExam"
    );


    const confirmDeleteExam =
    document.getElementById(
        "confirmDeleteExam"
    );


let examToDelete = null;


    // ========================================
    // VALIDATION
    // ========================================

    if (!name) {

        alert(
            "Please enter the exam name."
        );

        return;

    }


    if (!subject) {

        alert(
            "Please select a subject."
        );

        return;

    }


    if (!date) {

        alert(
            "Please select the exam date."
        );

        return;

    }


    if (!time) {

        alert(
            "Please select the exam time."
        );

        return;

    }


    if (!room) {

        alert(
            "Please enter the exam room."
        );

        return;

    }


    // ========================================
    // EDIT EXISTING EXAM
    // ========================================

    if (editingExamId !== null) {

        const exam =
            exams.find(
                (item) =>
                    item.id ===
                    editingExamId
            );


        if (!exam) {

            alert(
                "Exam could not be found."
            );

            return;

        }


        exam.name =
            name;

        exam.subject =
            subject;

        exam.date =
            date;

        exam.time =
            time;

        exam.room =
            room;

        exam.duration =
            duration ||
            "Not specified";


        // Exit edit mode

        editingExamId = null;


        addExamBtn.textContent =
            "➕ Add Exam";

    }


    // ========================================
    // ADD NEW EXAM
    // ========================================

    else {

        const newExam = {

            id: Date.now(),

            name:
                name,

            subject:
                subject,

            date:
                date,

            time:
                time,

            room:
                room,

            duration:
                duration ||
                "Not specified"

        };


        exams.push(
            newExam
        );

    }


    // ========================================
    // SAVE TO LOCAL STORAGE
    // ========================================

    localStorage.setItem(
        "exams",
        JSON.stringify(
            exams
        )
    );


    // ========================================
    // REFRESH EXAM LIST
    // ========================================

    displayExams();


    if (
        typeof displayDashboardUpcomingExams ===
        "function"
    ) {

        displayDashboardUpcomingExams();

    }


    // ========================================
    // CLEAR FORM
    // ========================================

    examName.value = "";

    examSubject.value = "";

    examDate.value = "";

    examTime.value = "";

    examRoom.value = "";

    examDuration.value = "";

}

// ========================================
// UPDATE UPCOMING EXAMS COUNT
// ========================================

function updateUpcomingExamsCount() {

    const countElement =
        document.getElementById(
            "upcomingExamsCount"
        );


    if (!countElement) {

        return;

    }


    const now =
        new Date();


    const upcomingCount =
        exams.filter(
            (exam) => {

                const examDateTime =
                    new Date(
                        `${exam.date}T${exam.time}`
                    );


                return (
                    examDateTime > now
                );

            }
        ).length;


    countElement.textContent =
        upcomingCount;

}

// ========================================
// EDIT EXAM
// ========================================

function editExam(id) {

    const exam =
        exams.find(
            (item) =>
                item.id === id
        );


    if (!exam) {

        return;

    }


    editingExamId =
        id;


    examName.value =
        exam.name;

    examSubject.value =
        exam.subject;

    examDate.value =
        exam.date;

    examTime.value =
        exam.time;

    examRoom.value =
        exam.room;

    examDuration.value =
        exam.duration;


    addExamBtn.textContent =
        "💾 Save Changes";


    document
        .querySelector(
            ".exam-form-card"
        )
        ?.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

}


// ========================================
// DISPLAY EXAMS
// ========================================

function displayExams() {

    if (!examsList) {

        return;

    }


    examsList.innerHTML = "";


    if (exams.length === 0) {

        examsList.innerHTML = `

            <div class="no-exams">

                <div class="no-exams-icon">
                    🎓
                </div>

                <h3>
                    No exams added
                </h3>

                <p>
                    Add your first exam above.
                </p>

            </div>

        `;

        return;

    }


    exams
        .slice()
        .sort(
            (a, b) =>
                new Date(
                    `${a.date}T${a.time}`
                ) -
                new Date(
                    `${b.date}T${b.time}`
                )
        )
        .forEach(
            (exam) => {

                const card =
                    document.createElement(
                        "div"
                    );


                const status =
                    getExamStatus(
                        exam
                    );


                card.className =
                    "exam-card";


                card.innerHTML = `

                    <div
                        class="exam-card-header">

                        <div>

                            <h3>
                                🎓 ${exam.name}
                            </h3>

                            <p>
                                📚 ${exam.subject}
                            </p>

                        </div>


                        <span
                            class="exam-status
                            ${status.className}">

                            ${status.text}

                        </span>

                    </div>


                    <div
                        class="exam-details">

                        <span>
                            📅 ${exam.date}
                        </span>

                        <span>
                            ⏰ ${exam.time}
                        </span>

                        <span>
                            📍 ${exam.room}
                        </span>

                        <span>
                            ⏱️ ${exam.duration}
                        </span>

                        <div
                            class="exam-countdown">

                            ⏳
                            ${status.countdown}

                        </div>

                    </div>


                    <div
                        class="exam-actions">

                        <button
                            class="edit-exam"
                            data-id="${exam.id}">

                            ✏️ Edit

                        </button>


                        <button
                            class="delete-exam"
                            data-id="${exam.id}">

                            🗑 Delete

                        </button>

                    </div>

                `;


                examsList.appendChild(
                    card
                );

            }
        );

}

function displayDashboardUpcomingExams() {

    const container =
        document.getElementById(
            "dashboardUpcomingExams"
        );


    if (!container) {

        return;

    }


    container.innerHTML = "";


    const upcomingExams =
        exams
            .filter(
                (exam) => {

                    const examDateTime =
                        new Date(
                            `${exam.date}T${exam.time}`
                        );


                    return (
                        examDateTime >
                        new Date()
                    );

                }
            )
            .sort(
                (a, b) => {

                    return new Date(
                        `${a.date}T${a.time}`
                    )
                    -
                    new Date(
                        `${b.date}T${b.time}`
                    );

                }
            )
            .slice(0, 3);



    if (
        upcomingExams.length === 0
    ) {

        container.innerHTML = `

            <div class="no-exams">

                <h3>
                    No upcoming exams
                </h3>

                <p>
                    Add exams to see them here.
                </p>

            </div>

        `;

        return;

    }



    upcomingExams.forEach(
        (exam) => {

            const status =
                getExamStatus(
                    exam
                );


            const item =
                document.createElement(
                    "div"
                );


            item.className =
                "exam-item";


            item.innerHTML = `

                <div class="exam-info">

                    <h3>
                        🎓 ${exam.name}
                    </h3>

                    <p>
                        📚 ${exam.subject}
                    </p>

                </div>


               <div class="exam-dashboard-right">

                   <span
                       class="exam-status ${status.className}">

                       ${status.text}

                   </span>


                    <p class="exam-dashboard-countdown">
                         ⏳ ${status.countdown}
                    </p>

               </div>

            `;


            container.appendChild(
                item
            );

        }
    );

}

// ========================================
// ADD EXAM BUTTON
// ========================================

if (addExamBtn) {

    addExamBtn.addEventListener(
        "click",
        addExam
    );

}


// ========================================
// EDIT / DELETE BUTTONS
// ========================================

if (examsList) {

    examsList.addEventListener(
        "click",
        (event) => {


            // --------------------------------
            // EDIT
            // --------------------------------

            const editButton =
                event.target.closest(
                    ".edit-exam"
                );


            if (editButton) {

                const id =
                    Number(
                        editButton.dataset.id
                    );


                editExam(id);


                return;

            }


            // --------------------------------
            // DELETE
            // --------------------------------

            const deleteButton =
                event.target.closest(
                    ".delete-exam"
                );


            if (!deleteButton) {

                return;

            }


            const id =
                Number(
                    deleteButton.dataset.id
                );


            // Open confirmation popup

            openDeleteExamModal(id);


        }
    );

}


// ========================================
// INITIALIZE EXAMS
// ========================================

updateExamSubjects();

displayExams();

displayDashboardUpcomingExams();

updateUpcomingExamsCount();

updateNoteSubjects();

displayNotes();


setInterval(
    () => {

        displayExams();


        if (
            typeof displayDashboardUpcomingExams ===
            "function"
        ) {

            displayDashboardUpcomingExams();

        }

    },
    1000
);

// ========================================
// DELETE EXAM MODAL
// ========================================

function openDeleteExamModal(id) {

    examToDelete = id;


    if (!deleteExamModal) {

        return;

    }


    deleteExamModal.classList.add(
        "show"
    );

}


function closeDeleteExamModal() {

    examToDelete = null;


    if (!deleteExamModal) {

        return;

    }


    deleteExamModal.classList.remove(
        "show"
    );

}


// ========================================
// GET EXAM STATUS WITH LIVE COUNTDOWN
// ========================================

function getExamStatus(exam) {

    const examDateTime =
        new Date(
            `${exam.date}T${exam.time}`
        );


    const now =
        new Date();


    const difference =
        examDateTime - now;


    // ========================================
    // COMPLETED
    // ========================================

    if (difference <= 0) {

        return {

            text:
                "Completed",

            className:
                "completed",

            countdown:
                "Exam finished"

        };

    }


    // ========================================
    // TIME CALCULATION
    // ========================================

    const totalSeconds =
        Math.floor(
            difference / 1000
        );


    const days =
        Math.floor(
            totalSeconds /
            (60 * 60 * 24)
        );


    const hours =
        Math.floor(
            (
                totalSeconds %
                (60 * 60 * 24)
            ) /
            (60 * 60)
        );


    const minutes =
        Math.floor(
            (
                totalSeconds %
                (60 * 60)
            ) /
            60
        );


    const seconds =
        totalSeconds % 60;


    // ========================================
    // CALENDAR DATE CHECK
    // ========================================

    const todayDate =
        new Date(
            now.getFullYear(),
            now.getMonth(),
            now.getDate()
        );


    const examDateOnly =
        new Date(
            examDateTime.getFullYear(),
            examDateTime.getMonth(),
            examDateTime.getDate()
        );


    const calendarDifference =
        Math.round(
            (
                examDateOnly -
                todayDate
            ) /
            (1000 * 60 * 60 * 24)
        );


    // ========================================
    // EXAM TODAY
    // ========================================

    if (
        calendarDifference === 0
    ) {

        return {

            text:
                "Exam Today",

            className:
                "today",

            countdown:
                `${hours}h ${minutes}m ${seconds}s remaining`

        };

    }


    // ========================================
    // TOMORROW
    // ========================================

    if (
        calendarDifference === 1
    ) {

        return {

            text:
                "Tomorrow",

            className:
                "tomorrow",

            countdown:
                `${hours}h ${minutes}m ${seconds}s remaining`

        };

    }


    // ========================================
    // UPCOMING
    // ========================================

    return {

        text:
            "Upcoming",

        className:
            "upcoming",

        countdown:
            `${days}d ${hours}h ${minutes}m ${seconds}s remaining`

    };

}

// ========================================
// DELETE MODAL EVENTS
// ========================================



document.addEventListener(
    "click",
    (event) => {


         // EDIT EXAM

        const editButton =
            event.target.closest(
                ".edit-exam"
            );


        if (editButton) {

            const id =
                Number(
                    editButton.dataset.id
                );


            editExam(id);

            return;

        }

        // DELETE CONFIRM

        if (
            event.target.id ===
            "confirmDeleteExam"
        ) {


            if (
                examToDelete === null
            ) {

                return;

            }


            exams =
                exams.filter(
                    (exam) =>
                        exam.id !==
                        examToDelete
                );


            localStorage.setItem(
                "exams",
                JSON.stringify(
                    exams
                )
            );


            displayExams();
            displayDashboardUpcomingExams();
            updateUpcomingExamsCount();


            if (
                typeof displayDashboardUpcomingExams ===
                "function"
            ) {

                displayDashboardUpcomingExams();

            }


            closeDeleteExamModal();

        }



        // CANCEL BUTTON

        if (
            event.target.id ===
            "cancelDeleteExam"
        ) {

            closeDeleteExamModal();

        }


    }
);

// ========================================
// DARK MODE
// ========================================

const themeToggle =
    document.getElementById(
        "themeToggle"
    );


if (
    localStorage.getItem(
        "darkMode"
    ) === "true"
) {

    document.body.classList.add(
        "dark-mode"
    );


    if (themeToggle) {

        themeToggle.textContent =
            "☀️ Disable";

    }

}



if (themeToggle) {

    themeToggle.addEventListener(
        "click",
        () => {


            document.body.classList.toggle(
                "dark-mode"
            );


            const enabled =
                document.body.classList.contains(
                    "dark-mode"
                );


            localStorage.setItem(
                "darkMode",
                enabled
            );


            themeToggle.textContent =
                enabled
                    ? "☀️ Disable"
                    : "🌙 Enable";


        }
    );

}

// ========================================
// CLEAR DATA MODAL
// ========================================


const clearDataBtn =
    document.getElementById(
        "clearDataBtn"
    );


const clearDataModal =
    document.getElementById(
        "clearDataModal"
    );


const cancelClearData =
    document.getElementById(
        "cancelClearData"
    );


const confirmClearData =
    document.getElementById(
        "confirmClearData"
    );



if (clearDataBtn) {

    clearDataBtn.addEventListener(
        "click",
        () => {


            clearDataModal.classList.add(
                "show"
            );


        }
    );

}



if (cancelClearData) {

    cancelClearData.addEventListener(
        "click",
        () => {

            clearDataModal.classList.remove(
                "show"
            );

        }
    );

}



if (confirmClearData) {

    confirmClearData.addEventListener(
        "click",
        () => {


            localStorage.removeItem(
                "exams"
            );


            localStorage.removeItem(
                "studyNotes"
            );


            localStorage.removeItem(
                "assignments"
            );


            localStorage.removeItem(
                "subjects"
            );


            location.reload();


        }
    );

}

// ========================================
// PROFILE
// ========================================


const profileName =
    document.getElementById(
        "profileName"
    );


const saveProfileBtn =
    document.getElementById(
        "saveProfileBtn"
    );



const savedName =
    localStorage.getItem(
        "studentName"
    );


if(savedName && profileName){

    profileName.value =
        savedName;

}


if(saveProfileBtn){

    saveProfileBtn.addEventListener(
        "click",
        () => {


           const name =
               profileName
               ? profileName.value.trim()
           : "";



            if(name){

                localStorage.setItem(
                    "studentName",
                    name
                );


                alert(
                    "Profile saved"
                );


                location.reload();

            }


        }
    );

}

// ========================================
// UPDATE PROFILE DISPLAY
// ========================================

function updateProfileDisplay() {


    const name =
        localStorage.getItem(
            "studentName"
        );


    const welcomeMessage =
        document.getElementById(
            "welcomeMessage"
        );


    const dashboardAvatar =
        document.getElementById(
            "dashboardAvatar"
        );


    const largeProfileAvatar =
        document.getElementById(
            "largeProfileAvatar"
        );


    const profileDisplayName =
        document.getElementById(
            "profileDisplayName"
        );



    if (name) {


        const formattedName =
            name.charAt(0).toUpperCase() +
            name.slice(1).toLowerCase();



        if (welcomeMessage) {

            welcomeMessage.textContent =
                `Good Evening, ${formattedName} 👋`;

        }



        if (dashboardAvatar) {

            dashboardAvatar.textContent =
                formattedName.charAt(0);

        }



        if (largeProfileAvatar) {

            largeProfileAvatar.textContent =
                formattedName.charAt(0);

        }



        if (profileDisplayName) {

            profileDisplayName.textContent =
                formattedName;

        }


    }

}

       updateProfileDisplay();

// ========================================
// SAVE PROFILE DETAILS
// ========================================


const profileCourseInput =
    document.getElementById(
        "profileCourseInput"
    );


const profileCollegeInput =
    document.getElementById(
        "profileCollegeInput"
    );


const profileYearInput =
    document.getElementById(
        "profileYearInput"
    );


const saveProfileDetails =
    document.getElementById(
        "saveProfileDetails"
    );



const profileCourse =
    document.getElementById(
        "profileCourse"
    );


const profileCollege =
    document.getElementById(
        "profileCollege"
    );

const profileYear =
    document.getElementById(
        "profileYear"
    );






// LOAD SAVED DETAILS

const savedCourse =
    localStorage.getItem(
        "studentCourse"
    );


const savedCollege =
    localStorage.getItem(
        "studentCollege"
    );


const savedYear =
    localStorage.getItem(
        "studentYear"
    );



if(savedCourse){

    if(profileCourse){

        profileCourse.textContent =
            savedCourse;

    }


    if(profileCourseInput){

        profileCourseInput.value =
            savedCourse;

    }

}



if(savedCollege){

    if(profileCollege){

        profileCollege.textContent =
            savedCollege;

    }


    if(profileCollegeInput){

        profileCollegeInput.value =
            savedCollege;

    }

}



if(savedYear){

    if(profileYearInput){

        profileYearInput.value =
            savedYear;

    }


    if(profileYear){

        profileYear.textContent =
            savedYear;

    }

}

// SAVE BUTTON

if(saveProfileDetails){

    saveProfileDetails.addEventListener(
        "click",
        () => {


            const course =
                profileCourseInput.value.trim();


            const college =
                profileCollegeInput.value.trim();


            const year =
                profileYearInput.value.trim();



            localStorage.setItem(
                "studentCourse",
                course
            );


            localStorage.setItem(
                "studentCollege",
                college
            );


            localStorage.setItem(
                "studentYear",
                year
            );

            if(profileYear){

               profileYear.textContent =
                 year || "Semester / Year";

            }



            profileCourse.textContent =
                course || "Course";


            profileCollege.textContent =
                college || "College Name";



            alert(
                "Profile details saved"
            );


        }
    );

}

// ========================================
// OPEN PROFILE FROM DASHBOARD AVATAR
// ========================================

const dashboardAvatar =
    document.getElementById(
        "dashboardAvatar"
    );


if (dashboardAvatar) {


    dashboardAvatar.addEventListener(
        "click",
        () => {


            // hide all sections

            document
            .querySelectorAll(
                ".page-section"
            )
            .forEach(
                section => {

                    section.classList.remove(
                        "active"
                    );

                }
            );



            // show profile

            const profile =
                document.getElementById(
                    "profile"
                );


            if(profile){

                profile.classList.add(
                    "active"
                );

            }


            // remove sidebar active

            document
            .querySelectorAll(
                ".nav-item"
            )
            .forEach(
                item => {

                    item.classList.remove(
                        "active"
                    );

                }
            );


        }
    );

}

// ========================================
// LOGOUT
// ========================================


const logoutBtn =
    document.getElementById(
        "logoutBtn"
    );


if(logoutBtn){


    logoutBtn.addEventListener(
        "click",
        () => {


            localStorage.removeItem(
                "isLoggedIn"
            );

             localStorage.removeItem(
                "loginTime"
            );


            window.location.href =
                "auth.html";


        }
    );


}