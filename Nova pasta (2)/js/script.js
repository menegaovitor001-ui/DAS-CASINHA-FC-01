
/* =========================================
   DAS CASINHA FC | JAVASCRIPT PRINCIPAL
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    /* =====================================
       MENU MOBILE
    ===================================== */

    const menuToggle = document.querySelector(".menu-toggle");
    const navMenu = document.querySelector(".nav-menu");

    if (menuToggle && navMenu) {

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.addEventListener("click", function () {

            const aberto = navMenu.classList.toggle("open");

            menuToggle.setAttribute("aria-expanded", String(aberto));
            menuToggle.setAttribute(
                "aria-label",
                aberto ? "Fechar menu" : "Abrir menu"
            );

            menuToggle.innerHTML = aberto ? "✕" : "☰";

        });

        navMenu.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {

                navMenu.classList.remove("open");

                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.setAttribute("aria-label", "Abrir menu");

                menuToggle.innerHTML = "☰";

            });

        });

    }


    /* =====================================
       ANO AUTOMÁTICO NO RODAPÉ
    ===================================== */

    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }


    /* =====================================
       JANELA DE CONTATOS DOS PATROCINADORES
    ===================================== */

    const sponsorButtons = document.querySelectorAll(".sponsor-open");

    const sponsorModal = document.getElementById("sponsor-modal");

    const sponsorModalName = document.getElementById("sponsor-modal-name");

    const sponsorModalLinks = document.getElementById("sponsor-modal-links");

    const sponsorModalClose = document.getElementById("sponsor-modal-close");


    // Verifica se a janela existe nesta página

    if (
        sponsorModal &&
        sponsorModalName &&
        sponsorModalLinks &&
        sponsorModalClose
    ) {

        /* ABRIR JANELA AO CLICAR NA LOGO */

        sponsorButtons.forEach(function (button) {

            button.addEventListener("click", function () {

                const name = button.dataset.name || "PATROCINADOR";

                const whatsapp = button.dataset.whatsapp || "";

                const instagram = button.dataset.instagram || "";

                const facebook = button.dataset.facebook || "";


                // Atualiza o nome do patrocinador

                sponsorModalName.textContent = name;


                // Limpa os contatos anteriores

                sponsorModalLinks.innerHTML = "";


                /* WHATSAPP */

                if (whatsapp.trim() !== "") {

                    const number = whatsapp.replace(/\D/g, "");

                    if (number !== "") {

                        const whatsappLink = document.createElement("a");

                        whatsappLink.href =
                            "https://wa.me/" + number +
                            "?text=" + encodeURIComponent(
                                "Olá! Conheci sua empresa pelo site do Das Casinha FC."
                            );

                        whatsappLink.className = "sponsor-contact-link";

                        whatsappLink.target = "_blank";

                        whatsappLink.rel = "noopener noreferrer";

                        whatsappLink.textContent = "WHATSAPP";

                        sponsorModalLinks.appendChild(whatsappLink);

                    }

                }


                /* INSTAGRAM */

                if (instagram.trim() !== "") {

                    const instagramLink = document.createElement("a");

                    instagramLink.href = instagram;

                    instagramLink.className = "sponsor-contact-link";

                    instagramLink.target = "_blank";

                    instagramLink.rel = "noopener noreferrer";

                    instagramLink.textContent = "INSTAGRAM";

                    sponsorModalLinks.appendChild(instagramLink);

                }


                /* FACEBOOK */

                if (facebook.trim() !== "") {

                    const facebookLink = document.createElement("a");

                    facebookLink.href = facebook;

                    facebookLink.className = "sponsor-contact-link";

                    facebookLink.target = "_blank";

                    facebookLink.rel = "noopener noreferrer";

                    facebookLink.textContent = "FACEBOOK";

                    sponsorModalLinks.appendChild(facebookLink);

                }


                /* MENSAGEM QUANDO NÃO EXISTEM CONTATOS */

                if (sponsorModalLinks.children.length === 0) {

                    const message = document.createElement("div");

                    message.className = "sponsor-no-contact";

                    message.textContent =
                        "Os contatos deste patrocinador ainda não foram cadastrados.";

                    sponsorModalLinks.appendChild(message);

                }


                // Abre a janela

                if (!sponsorModal.open) {
                    sponsorModal.showModal();
                }

            });

        });


        /* FECHAR PELO BOTÃO */

        sponsorModalClose.addEventListener("click", function () {

            sponsorModal.close();

        });


        /* FECHAR CLICANDO FORA DA JANELA */

        sponsorModal.addEventListener("click", function (event) {

            if (event.target === sponsorModal) {

                sponsorModal.close();

            }

        });

    }

});
