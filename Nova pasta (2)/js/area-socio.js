
/* =========================================
   DAS CASINHA FC | ÁREA DO SÓCIO
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const SESSION_KEY = "dasCasinhaSession";
    const STORAGE_KEY = "dasCasinhaUsers";

    const session = JSON.parse(
        sessionStorage.getItem(SESSION_KEY) || "null"
    );

    // PROTEÇÃO INICIAL
    if (!session || !session.id) {
        window.location.href = "login.html";
        return;
    }

    const users = JSON.parse(
        localStorage.getItem(STORAGE_KEY) || "[]"
    );

    const user = users.find(
        item => String(item.id) === String(session.id)
    );

    if (!user) {
        sessionStorage.removeItem(SESSION_KEY);
        window.location.href = "login.html";
        return;
    }

    // IDENTIFICAÇÃO
    const name = user.name || "Sócio";
    const initials = name.trim()
        .split(/\s+/)
        .slice(0, 2)
        .map(part => part[0].toUpperCase())
        .join("");

    const dashboardName = document.getElementById("dashboard-name");
    const cardName = document.getElementById("card-member-name");
    const avatar = document.getElementById("member-avatar");

    if (dashboardName) dashboardName.textContent = name.split(" ")[0];
    if (cardName) cardName.textContent = name;
    if (avatar) avatar.textContent = initials;

    if (user.avatar && avatar) {
        const image = document.createElement("img");
        image.src = user.avatar;
        image.alt = "Foto do membro";
        avatar.textContent = "";
        avatar.appendChild(image);
    }

    // DADOS DO PLANO
    const planPrices = {
        Bronze: 15,
        Prata: 25,
        Ouro: 40,
        Diamante: 60
    };

    const plan = user.memberPlan || "";
    const price = planPrices[plan];

    const planElement = document.getElementById("dashboard-plan");
    const priceElement = document.getElementById("dashboard-price");
    const cardPlan = document.getElementById("card-member-plan");

    if (planElement) {
        planElement.textContent = plan || "Aguardando adesão";
    }

    if (cardPlan) {
        cardPlan.textContent = plan || "PENDENTE";
    }

    if (priceElement) {
        priceElement.textContent = price
            ? price.toLocaleString("pt-BR", {
                style: "currency",
                currency: "BRL"
            })
            : "A definir";
    }

    // SITUAÇÃO DO MEMBRO
    const status = user.memberStatus || "aguardando_pagamento";

    const statusNames = {
        aguardando_pagamento: "AGUARDANDO PAGAMENTO",
        aguardando_confirmacao: "EM ANÁLISE",
        ativo: "ATIVO",
        inadimplente: "INADIMPLENTE",
        cancelado: "CANCELADO"
    };

    const statusText = statusNames[status] || "AGUARDANDO";

    const statusElement = document.getElementById("dashboard-status");
    const cardStatus = document.getElementById("card-member-status");
    const paymentDescription = document.getElementById("payment-description");

    if (statusElement) statusElement.textContent = statusText;
    if (cardStatus) cardStatus.textContent = statusText;

    if (paymentDescription) {
        paymentDescription.textContent =
            status === "ativo"
                ? "Sua associação está ativa. Obrigado por apoiar o clube!"
                : "Sua adesão está aguardando a confirmação da diretoria.";
    }

    // IDENTIFICAÇÃO
    const memberId = user.memberId || "PENDENTE";
    const memberIdElement = document.getElementById("card-member-id");

    if (memberIdElement) {
        memberIdElement.textContent = memberId;
    }

    // ANO
    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }

    // SAIR
    const logoutButton = document.getElementById("member-logout");

    if (logoutButton) {
        logoutButton.addEventListener("click", function () {
            sessionStorage.removeItem(SESSION_KEY);
            window.location.href = "login.html";
        });
    }

});
