
document.addEventListener("DOMContentLoaded", function () {

    const year = document.getElementById("data-year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }

    const form = document.getElementById("member-data-form");
    const message = document.getElementById("data-message");

    const sessionKey = "dasCasinhaSession";

    const session = JSON.parse(
        localStorage.getItem(sessionKey) || "null"
    );

    if (!session) {
        if (message) {
            message.textContent =
                "Nenhuma sessão encontrada. Entre pela sua conta de membro.";
            message.classList.add("show");
        }

        if (form) {
            form.querySelectorAll("input").forEach(input => {
                input.disabled = true;
            });

            form.querySelector("button[type='submit']").disabled = true;
        }

        return;
    }

    const savedData = JSON.parse(
        localStorage.getItem("dasCasinhaMemberData") || "null"
    );

    const member = savedData || session;

    const fields = {
        name: document.getElementById("data-name"),
        email: document.getElementById("data-email"),
        phone: document.getElementById("data-phone"),
        plan: document.getElementById("data-plan")
    };

    fields.name.value = member.name || "";
    fields.email.value = member.email || "";
    fields.phone.value = member.phone || "";
    fields.plan.value = member.plan || "";

    document.getElementById("profile-name").textContent =
        member.name || "Nome do membro";

    document.getElementById("profile-email").textContent =
        member.email || "E-mail não informado";

    const initials = (member.name || "DC")
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map(part => part[0])
        .join("")
        .toUpperCase();

    document.getElementById("profile-initials").textContent =
        initials || "DC";

    if (member.createdAt) {
        document.getElementById("data-created").value =
            new Date(member.createdAt).toLocaleDateString("pt-BR");
    }

    if (form) {
        form.addEventListener("submit", function (event) {

            event.preventDefault();

            const updatedMember = {
                ...member,
                name: fields.name.value.trim(),
                email: fields.email.value.trim(),
                phone: fields.phone.value.trim()
            };

            if (!updatedMember.name || !updatedMember.email) {
                message.textContent =
                    "Preencha seu nome e e-mail.";
                message.classList.add("show");
                return;
            }

            localStorage.setItem(
                "dasCasinhaMemberData",
                JSON.stringify(updatedMember)
            );

            // Atualiza a sessão demonstrativa.
            localStorage.setItem(
                sessionKey,
                JSON.stringify(updatedMember)
            );

            document.getElementById("profile-name").textContent =
                updatedMember.name;

            document.getElementById("profile-email").textContent =
                updatedMember.email;

            message.textContent =
                "Dados atualizados neste navegador com sucesso!";

            message.classList.add("show");

        });
    }

});



