
/* =========================================
   DAS CASINHA FC | PERFIL NO CABEÇALHO
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const SESSION_KEY = "dasCasinhaSession";
    const STORAGE_KEY = "dasCasinhaUsers";

    const loginLink = document.getElementById("header-login");
    const profileLink = document.getElementById("header-profile");
    const avatar = document.getElementById("header-avatar");
    const userName = document.getElementById("header-user-name");

    if (!loginLink || !profileLink || !avatar || !userName) {
        return;
    }

    function getSession() {
        try {
            return JSON.parse(sessionStorage.getItem(SESSION_KEY));
        } catch (error) {
            return null;
        }
    }

    function getUsers() {
        try {
            return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
        } catch (error) {
            return [];
        }
    }

    function getInitials(name) {
        return (name || "Usuário")
            .trim()
            .split(/\s+/)
            .slice(0, 2)
            .map(part => part.charAt(0).toUpperCase())
            .join("");
    }

    function updateHeader() {
        const session = getSession();

        if (!session || !session.id) {
            loginLink.hidden = false;
            profileLink.hidden = true;
            return;
        }

        const users = getUsers();

        const user = users.find(function (item) {
            return String(item.id) === String(session.id);
        });

        if (!user) {
            sessionStorage.removeItem(SESSION_KEY);
            loginLink.hidden = false;
            profileLink.hidden = true;
            return;
        }

        loginLink.hidden = true;
        profileLink.hidden = false;

        userName.textContent = user.name || "Minha conta";

        if (user.avatar) {
            avatar.innerHTML = "";

            const image = document.createElement("img");
            image.src = user.avatar;
            image.alt = "Foto do perfil";

            avatar.appendChild(image);
        } else {
            avatar.textContent = getInitials(user.name);
        }
    }

    updateHeader();

});
