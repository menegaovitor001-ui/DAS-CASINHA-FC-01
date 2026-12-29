
document.addEventListener("DOMContentLoaded", function () {

    const year = document.getElementById("card-year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }

    const session = JSON.parse(
        localStorage.getItem("dasCasinhaSession") || "null"
    );

    const savedData = JSON.parse(
        localStorage.getItem("dasCasinhaMemberData") || "null"
    );

    const member = savedData || session;

    if (!member) {
        alert("Nenhum membro encontrado. Acesse sua conta primeiro.");
        window.location.href = "index.html";
        return;
    }

    const name = member.name || "MEMBRO DAS CASINHA";
    const email = member.email || "";
    const plan = member.plan || "MEMBRO";

    // Número provisório de demonstração.
    // A numeração oficial será gerada pelo Supabase.
    let memberNumber = localStorage.getItem("dasCasinhaMemberNumber");

    if (!memberNumber) {
        memberNumber = "DC-" + String(
            Math.floor(Math.random() * 9000) + 1000
        );

        localStorage.setItem(
            "dasCasinhaMemberNumber",
            memberNumber
        );
    }

    const initials = name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map(part => part.charAt(0))
        .join("")
        .toUpperCase();

    document.getElementById("card-name").textContent =
        name.toUpperCase();

    document.getElementById("card-initials").textContent =
        initials || "DC";

    document.getElementById("card-number").textContent =
        memberNumber;

    document.getElementById("card-plan").textContent =
        plan.toUpperCase();

    document.getElementById("information-name").textContent =
        name;

    document.getElementById("information-plan").textContent =
        plan;

    document.getElementById("information-number").textContent =
        memberNumber;

    document.getElementById("card-status").textContent =
        "CARTEIRINHA DEMONSTRATIVA";

    const printButton = document.getElementById("print-card");

    if (printButton) {
        printButton.addEventListener("click", function () {
            window.print();
        });
    }

});
