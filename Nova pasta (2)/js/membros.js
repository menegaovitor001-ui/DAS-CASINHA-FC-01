
/* =========================================
   DAS CASINHA FC | CADASTRO DE MEMBROS
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const MEMBER_KEY = "dasCasinhaMemberData";
    const SESSION_KEY = "dasCasinhaSession";

    const form = document.getElementById("member-form");
    const message = document.getElementById("member-message");
    const year = document.getElementById("auth-year");

    // Atualiza o ano automaticamente
    if (year) {
        year.textContent = new Date().getFullYear();
    }

    if (!form) {
        console.error("Formulário de cadastro não encontrado.");
        return;
    }

    // Selecionar plano pelos cartões
    const planButtons = document.querySelectorAll(".member-select");
    const planSelect = document.getElementById("member-plan");

    planButtons.forEach(function (button) {
        button.addEventListener("click", function () {

            const selectedPlan = button.dataset.plan;

            if (planSelect && selectedPlan) {
                planSelect.value = selectedPlan;
                planSelect.dispatchEvent(
                    new Event("change", { bubbles: true })
                );

                planSelect.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });
            }
        });
    });

    // Cadastro do membro
    form.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("member-name").value.trim();
        const email = document.getElementById("member-email").value.trim().toLowerCase();
        const phone = document.getElementById("member-phone").value.trim();
        const plan = document.getElementById("member-plan").value;
        const terms = document.getElementById("member-terms");

        // Validação dos campos
        if (!name || !email || !phone || !plan) {
            showMessage("Preencha todos os campos obrigatórios.", "error");
            return;
        }

        const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

        if (!emailValid) {
            showMessage("Digite um e-mail válido.", "error");
            return;
        }

        if (terms && !terms.checked) {
            showMessage("Você precisa aceitar os termos para continuar.", "error");
            return;
        }

        // Dados do membro
        const memberData = {
            id: "DC-" + Date.now(),
            name: name,
            email: email,
            phone: phone,
            plan: plan,
            status: "Cadastro realizado",
            createdAt: new Date().toISOString()
        };

        try {

            // Salva os dados do membro
            localStorage.setItem(
                MEMBER_KEY,
                JSON.stringify(memberData)
            );

            // Cria a sessão para acessar a área do membro
            localStorage.setItem(
                SESSION_KEY,
                JSON.stringify(memberData)
            );

            showMessage(
                "Cadastro realizado com sucesso! Redirecionando...",
                "success"
            );

            // Evita novo envio durante o redirecionamento
            const submitButton = form.querySelector(
                'button[type="submit"], input[type="submit"]'
            );

            if (submitButton) {
                submitButton.disabled = true;
            }

            // Redireciona para a área do membro
            setTimeout(function () {
                window.location.href = "minha-conta.html";
            }, 1200);

        } catch (error) {

            console.error("Erro ao salvar cadastro:", error);

            showMessage(
                "Não foi possível concluir o cadastro. Tente novamente.",
                "error"
            );
        }

    });

    // Exibição de mensagens
    function showMessage(text, type) {

        if (!message) {
            alert(text);
            return;
        }

        message.textContent = text;
        message.className = "member-message " + type;
        message.style.display = "block";
    }

});
