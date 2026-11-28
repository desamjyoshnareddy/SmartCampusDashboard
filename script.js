
// Select the theme button
const themeButton = document.getElementById("themeToggle");

// Change Light Mode and Dark Mode
themeButton.addEventListener("click", function () {

    const currentTheme = document.documentElement.getAttribute("data-theme");

    if (currentTheme === "dark") {
        document.documentElement.setAttribute("data-theme", "light");
        themeButton.innerHTML = "🌙 Dark Mode";
    } else {
        document.documentElement.setAttribute("data-theme", "dark");
        themeButton.innerHTML = "☀️ Light Mode";
    }

});

// Dashboard card details
function showDetails(name) {
    alert("Welcome to " + name + " section!");
}
