
document.addEventListener("DOMContentLoaded", function () {

    const year = document.getElementById("store-year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }

    // Substitua pelo WhatsApp comercial do clube.
    const whatsapp = "5519981928357";

    const buttons = document.querySelectorAll(".product-button");

    buttons.forEach(function (button) {

        button.addEventListener("click", function () {

            const product = button.dataset.product;

            const message =
                `Olá! Tenho interesse no produto ${product} da loja oficial do DAS CASINHA FC. Gostaria de saber a disponibilidade e os valores.`;

            const url =
                `https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`;

            window.open(url, "_blank");

        });

    });

});
