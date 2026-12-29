
document.addEventListener("DOMContentLoaded", function () {

    const year = document.getElementById("account-year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }

    // Prévia visual: dados fictícios até implementarmos
    // a autenticação real dos membros.
    const memberName = document.getElementById("member-name");
    const memberEmail = document.getElementById("member-email");

    const session = JSON.parse(
        localStorage.getItem("dasCasinhaSession") || "null"
    );

    if (session) {
        if (memberName && session.name) {
            memberName.textContent = session.name;
        }

        if (memberEmail && session.email) {
            memberEmail.textContent = session.email;
        }
    }

    const logoutButton = document.getElementById("logout-button");

    if (logoutButton) {
        logoutButton.addEventListener("click", function () {
            localStorage.removeItem("dasCasinhaSession");
            window.location.href = "index.html";
        });
    }

});
