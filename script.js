// SHOW SIGNUP PAGE
function showSignup() {
  document.getElementById("loginBox").classList.add("hidden");
  document.getElementById("signupBox").classList.remove("hidden");
}

// SHOW LOGIN PAGE
function showLogin() {
  document.getElementById("signupBox").classList.add("hidden");
  document.getElementById("loginBox").classList.remove("hidden");
}

// LOGIN FUNCTION
function login() {

  let username = document.getElementById("loginUsername").value.trim();
  let password = document.getElementById("loginPassword").value.trim();
  let userType = document.getElementById("userType").value;

  // EMPTY FIELDS
  if (
    username === "" ||
    password === "" ||
    userType === "Select Role"
  ) {
    alert("Please fill all the fields!");
    return;
  }

  // INVALID INFORMATION
  if (
    username.length < 3 ||
    password.length < 6
  ) {
    alert("Please enter valid information!");
    return;
  }

  // SUCCESS LOGIN
  alert("Login Successful!");

  // OPEN DASHBOARD
  document.getElementById("mainContainer").classList.add("hidden");
  document.getElementById("dashboard").classList.remove("hidden");

  let dashboardTitle =
    document.getElementById("dashboardTitle");

  let dashboardGrid =
    document.getElementById("dashboardGrid");

  dashboardGrid.innerHTML = "";

  // ADMIN DASHBOARD
  if (userType === "Admin") {

    dashboardTitle.innerHTML = "Admin Dashboard";

    const adminCards = [
      {
        title: "Events Upload",
        text: "Upload and manage campus events notices."
      },
      {
        title: "Placement Upload",
        text: "Upload placement company details and updates."
      },
      {
        title: "Exams Upload",
        text: "Upload exam schedules and notifications."
      },
      {
        title: "Results Upload",
        text: "Manage and upload student results."
      },
      {
        title: "Notice Upload",
        text: "Upload important campus announcements."
      },
      {
        title: "Assignments Upload",
        text: "Upload assignments and deadlines."
      }
    ];

    adminCards.forEach(card => {
      dashboardGrid.innerHTML += `
                <div class="dashboard-card">
                    <h2>${card.title}</h2>
                    <p>${card.text}</p>
                    <button>Upload</button>
                </div>
            `;
    });

  } else {

    // STUDENT DASHBOARD
    dashboardTitle.innerHTML = "Student Dashboard";

    const studentCards = [
      {
        title: "Events",
        text: "Check latest campus events and activities."
      },
      {
        title: "Placements",
        text: "View placement drives and company details."
      },
      {
        title: "Exams",
        text: "View exam schedules and updates."
      },
      {
        title: "Results",
        text: "Check your semester results and marks."
      },
      {
        title: "Notices",
        text: "View all important campus notices."
      },
      {
        title: "Assignments",
        text: "Check assignments and submission deadlines."
      }
    ];

    studentCards.forEach(card => {
      dashboardGrid.innerHTML += `
                <div class="dashboard-card">
                    <h2>${card.title}</h2>
                    <p>${card.text}</p>
                    <button>View</button>
                </div>
            `;
    });
  }
}

// SIGNUP FUNCTION
function signupUser() {

  let name =
    document.getElementById("signupName").value.trim();

  let email =
    document.getElementById("signupEmail").value.trim();

  let password =
    document.getElementById("signupPassword").value.trim();

  let role =
    document.getElementById("signupRole").value;

  // EMPTY FIELDS
  if (
    name === "" ||
    email === "" ||
    password === "" ||
    role === "Select Role"
  ) {
    alert("Please fill all the fields!");
    return;
  }

  // INVALID INFORMATION
  if (
    name.length < 3 ||
    !email.includes("@") ||
    password.length < 6
  ) {
    alert("Please enter valid information!");
    return;
  }

  // SUCCESS SIGNUP
  alert("Signup Successful!");

  // RETURN TO LOGIN
  showLogin();
}

// SEARCH FUNCTION
function searchCards() {

  let input =
    document.getElementById("searchInput")
      .value.toLowerCase();

  let cards =
    document.querySelectorAll(".dashboard-card");

  cards.forEach(card => {

    let title =
      card.querySelector("h2")
        .innerText.toLowerCase();

    if (title.includes(input)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
}

// LOGOUT
function logout() {

  document.getElementById("dashboard")
    .classList.add("hidden");

  document.getElementById("mainContainer")
    .classList.remove("hidden");
}

// BACK BUTTON
function goBack() {

  document.getElementById("dashboard")
    .classList.add("hidden");

  document.getElementById("mainContainer")
    .classList.remove("hidden");
}
