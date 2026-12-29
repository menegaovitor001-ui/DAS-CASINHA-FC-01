
document.addEventListener("DOMContentLoaded", function () {

    const year = document.getElementById("benefits-year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }

});
