/**
 * Student Dashboard - Vanilla JavaScript
 *
 * This script handles rendering the student list,
 * filtering by search, and displaying student details.
 */

// ============================================
// Sample Student Data
// ============================================
const students = [
  {
    id: "STU-1001",
    firstName: "Emma",
    lastName: "Johnson",
    age: 20,
    grade: "A",
    email: "emma.johnson@student.edu",
    major: "Computer Science",
  },
  {
    id: "STU-1002",
    firstName: "Liam",
    lastName: "Williams",
    age: 21,
    grade: "B+",
    email: "liam.williams@student.edu",
    major: "Mechanical Engineering",
  },
  {
    id: "STU-1003",
    firstName: "Sophia",
    lastName: "Brown",
    age: 19,
    grade: "A-",
    email: "sophia.brown@student.edu",
    major: "Biology",
  },
  {
    id: "STU-1004",
    firstName: "Noah",
    lastName: "Davis",
    age: 22,
    grade: "B",
    email: "noah.davis@student.edu",
    major: "Economics",
  },
  {
    id: "STU-1005",
    firstName: "Olivia",
    lastName: "Miller",
    age: 20,
    grade: "A+",
    email: "olivia.miller@student.edu",
    major: "Psychology",
  },
  {
    id: "STU-1006",
    firstName: "James",
    lastName: "Wilson",
    age: 21,
    grade: "B-",
    email: "james.wilson@student.edu",
    major: "Physics",
  },
  {
    id: "STU-1007",
    firstName: "Ava",
    lastName: "Moore",
    age: 19,
    grade: "A",
    email: "ava.moore@student.edu",
    major: "English Literature",
  },
  {
    id: "STU-1008",
    firstName: "Benjamin",
    lastName: "Taylor",
    age: 23,
    grade: "C+",
    email: "benjamin.taylor@student.edu",
    major: "History",
  },
];

// ============================================
// DOM Element References
// ============================================
const searchInput = document.getElementById("searchInput");
const studentsContainer = document.getElementById("studentsContainer");
const noResults = document.getElementById("noResults");
const detailsSection = document.getElementById("detailsSection");
const closeDetailsBtn = document.getElementById("closeDetails");

// Detail field elements
const detailsAvatar = document.getElementById("detailsAvatar");
const detailsName = document.getElementById("detailsName");
const detailsGrade = document.getElementById("detailsGrade");
const detailsAge = document.getElementById("detailsAge");
const detailsId = document.getElementById("detailsId");
const detailsEmail = document.getElementById("detailsEmail");
const detailsMajor = document.getElementById("detailsMajor");

// ============================================
// Utility Functions
// ============================================

/**
 * Returns the initials of a student's first and last name.
 * @param {Object} student - The student object.
 * @returns {string} Initials (e.g., "EJ").
 */
function getInitials(student) {
  return (student.firstName[0] + student.lastName[0]).toUpperCase();
}

/**
 * Returns the full name of a student.
 * @param {Object} student - The student object.
 * @returns {string} Full name.
 */
function getFullName(student) {
  return `${student.firstName} ${student.lastName}`;
}

// ============================================
// Core Functions
// ============================================

/**
 * Renders a list of student cards into the DOM.
 * @param {Array} studentList - Array of student objects to display.
 */
function renderStudents(studentList) {
  // Clear existing content
  studentsContainer.innerHTML = "";

  // If no students, show the friendly empty state
  if (studentList.length === 0) {
    studentsContainer.classList.add("hidden");
    noResults.classList.remove("hidden");
    return;
  }

  // Hide empty state and show the grid
  studentsContainer.classList.remove("hidden");
  noResults.classList.add("hidden");

  // Build and append each student card
  studentList.forEach((student) => {
    const card = document.createElement("div");
    card.className = "student-card";
    card.setAttribute("role", "button");
    card.setAttribute("tabindex", "0");
    card.setAttribute("aria-label", `View details for ${getFullName(student)}`);

    const initials = getInitials(student);
    const fullName = getFullName(student);

    card.innerHTML = `
      <div class="card-header">
        <div class="card-avatar">${initials}</div>
        <div>
          <div class="card-name">${fullName}</div>
          <div class="card-grade">Grade: ${student.grade}</div>
        </div>
      </div>
      <div class="card-meta">
        <span>Age: ${student.age}</span>
        <span>ID: ${student.id}</span>
      </div>
      <button class="view-btn">View Details</button>
    `;

    // Click anywhere on the card to open details
    card.addEventListener("click", () => {
      showStudentDetails(student);
    });

    // Keyboard accessibility: Enter or Space opens details
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        showStudentDetails(student);
      }
    });

    studentsContainer.appendChild(card);
  });
}

/**
 * Displays detailed information for a selected student in a modal panel.
 * @param {Object} student - The selected student object.
 */
function showStudentDetails(student) {
  const fullName = getFullName(student);

  // Populate detail fields
  detailsAvatar.textContent = getInitials(student);
  detailsName.textContent = fullName;
  detailsGrade.textContent = `Grade: ${student.grade}`;
  detailsAge.textContent = student.age;
  detailsId.textContent = student.id;
  detailsEmail.textContent = student.email;
  detailsMajor.textContent = student.major;

  // Show the details section with fade-in animation
  detailsSection.classList.remove("hidden");

  // Lock body scroll while modal is open
  document.body.style.overflow = "hidden";
}

/**
 * Hides the student details modal and restores page scrolling.
 */
function hideStudentDetails() {
  detailsSection.classList.add("hidden");
  document.body.style.overflow = "";
}

/**
 * Filters the student list based on the search query.
 * The search is case-insensitive and matches against first or last name.
 * @param {string} query - The user's search input.
 */
function filterStudents(query) {
  const normalizedQuery = query.trim().toLowerCase();

  // If search is empty, show all students
  if (normalizedQuery === "") {
    renderStudents(students);
    return;
  }

  // Filter students whose first or last name includes the query
  const filtered = students.filter((student) => {
    const fullName = getFullName(student).toLowerCase();
    const first = student.firstName.toLowerCase();
    const last = student.lastName.toLowerCase();
    return (
      fullName.includes(normalizedQuery) ||
      first.includes(normalizedQuery) ||
      last.includes(normalizedQuery)
    );
  });

  renderStudents(filtered);
}

// ============================================
// Event Listeners
// ============================================

// Real-time search as the user types
searchInput.addEventListener("input", (e) => {
  filterStudents(e.target.value);
});

// Close details when the close button is clicked
closeDetailsBtn.addEventListener("click", hideStudentDetails);

// Close details when clicking the backdrop (outside the card)
detailsSection.addEventListener("click", (e) => {
  if (e.target === detailsSection) {
    hideStudentDetails();
  }
});

// Close details with the Escape key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !detailsSection.classList.contains("hidden")) {
    hideStudentDetails();
  }
});

// ============================================
// Initialization
// ============================================

// Render all students on initial page load
renderStudents(students);