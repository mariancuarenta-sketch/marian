function goTo(url) {
    const loader = document.getElementById("loading-screen");
    loader.classList.add("active");

    setTimeout(() => {
        loader.classList.remove("active");
        window.location.href = url;
    }, 900);
}



/* LOGIN */
function login() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    if (user === "marian" && pass === "12345") {
        localStorage.setItem("logged", "yes");
        goTo("home.html");
    } else {
        document.getElementById("error-msg").innerHTML = "Wrong username or password!";
    }
}

/* LOGOUT */
function logout() {
    localStorage.removeItem("logged");
    goTo("index.html");
}

if (restricted.includes(current)) {
    if (localStorage.getItem("logged") !== "yes") {
        window.location.href = "index.html";
    }
}

function openProject(n) {
    const modal = document.getElementById("modal");
    const img = document.getElementById("modal-img");
    const desc = document.getElementById("modal-desc");

    modal.style.display = "flex";

    if (n === 1) {
        img.src = "pro 1.png";
        desc.innerHTML = "A simple Java program that uses loops and conditional statements to generate and display a custom pattern.";
    }
    if (n === 2) {
        img.src = "pro 2.png";
        desc.innerHTML = "A Python code that creates a pattern using a loop and conditional statements to build a custom string output.";
    }
    if (n === 3) {
        img.src = "pro 3.png";
        desc.innerHTML = "A basic Python program that uses functions and loops to compute and display the factorial of a number.";
    }
}

function closeProject() {
    document.getElementById("modal").style.display = "none";
}