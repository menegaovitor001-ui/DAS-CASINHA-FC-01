
/* =========================================
   DAS CASINHA FC | MINHA CONTA
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const STORAGE_KEY = "dasCasinhaUsers";
    const SESSION_KEY = "dasCasinhaSession";

    const year = document.getElementById("auth-year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }

    function showMessage(element, message, type) {
        if (!element) return;

        element.textContent = message;
        element.className = "auth-message " + type;
    }

    function normalizeEmail(email) {
        return String(email || "").trim().toLowerCase();
    }

    function getUsers() {
        try {
            const users = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
            return Array.isArray(users) ? users : [];
        } catch (error) {
            console.error("Erro ao carregar usuários:", error);
            return [];
        }
    }

    function saveUsers(users) {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
            return true;
        } catch (error) {
            console.error("Erro ao salvar usuários:", error);
            return false;
        }
    }

    function getSession() {
        try {
            return JSON.parse(sessionStorage.getItem(SESSION_KEY));
        } catch (error) {
            return null;
        }
    }

    async function hashPassword(password) {
        if (!window.crypto || !window.crypto.subtle) {
            throw new Error("Abra o site pelo Live Server para utilizar esta função.");
        }

        const data = new TextEncoder().encode(password);
        const hash = await window.crypto.subtle.digest("SHA-256", data);

        return Array.from(new Uint8Array(hash))
            .map(byte => byte.toString(16).padStart(2, "0"))
            .join("");
    }

    function getInitials(name) {
        return String(name || "DC")
            .trim()
            .split(/\s+/)
            .slice(0, 2)
            .map(part => part.charAt(0))
            .join("")
            .toUpperCase();
    }

    function updateAvatar(user) {
        const avatar = document.getElementById("account-avatar");

        if (!avatar) return;

        avatar.innerHTML = "";

        if (user.avatar) {
            const image = document.createElement("img");
            image.src = user.avatar;
            image.alt = "Foto de perfil";
            avatar.appendChild(image);
        } else {
            avatar.textContent = getInitials(user.name);
        }
    }

    /* PROTEGER A PÁGINA */

    const session = getSession();

    if (!session || !session.id) {
        window.location.replace("login.html");
        return;
    }

    let users = getUsers();

    let currentUser = users.find(function (user) {
        return String(user.id) === String(session.id);
    });

    if (!currentUser) {
        sessionStorage.removeItem(SESSION_KEY);
        window.location.replace("login.html");
        return;
    }

    /* CARREGAR INFORMAÇÕES */

    const nameTitle = document.getElementById("account-name");
    const emailTitle = document.getElementById("account-email");
    const roleBadge = document.getElementById("account-role");

    const nameInput = document.getElementById("account-name-input");
    const emailInput = document.getElementById("account-email-input");
    const phoneInput = document.getElementById("account-phone-input");
    const roleInput = document.getElementById("account-role-input");

    function renderUser() {
        nameTitle.textContent = currentUser.name || "Usuário";
        emailTitle.textContent = currentUser.email || "";

        const role = currentUser.role === "jogador" ? "JOGADOR" : "TORCEDOR";

        roleBadge.textContent = role;
        roleInput.value = role;

        nameInput.value = currentUser.name || "";
        emailInput.value = currentUser.email || "";
        phoneInput.value = currentUser.phone || "";

        updateAvatar(currentUser);
    }

    renderUser();

    /* ALTERAR FOTO */

    const photoInput = document.getElementById("account-photo");

    photoInput.addEventListener("change", function () {

        const file = photoInput.files[0];

        if (!file) return;

        const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

        if (!allowedTypes.includes(file.type)) {
            alert("Escolha uma imagem JPG, PNG ou WEBP.");
            photoInput.value = "";
            return;
        }

        if (file.size > 1.5 * 1024 * 1024) {
            alert("A imagem precisa ter no máximo 1,5 MB.");
            photoInput.value = "";
            return;
        }

        const reader = new FileReader();

        reader.onload = function (event) {

            const previousAvatar = currentUser.avatar;

            currentUser.avatar = event.target.result;

            const updatedUsers = getUsers();
            const index = updatedUsers.findIndex(function (user) {
                return String(user.id) === String(currentUser.id);
            });

            if (index === -1) {
                currentUser.avatar = previousAvatar;
                alert("Não foi possível localizar sua conta.");
                return;
            }

            updatedUsers[index] = currentUser;

            if (!saveUsers(updatedUsers)) {
                currentUser.avatar = previousAvatar;
                alert("Não foi possível salvar a foto. Tente uma imagem menor.");
                return;
            }

            users = updatedUsers;
            updateAvatar(currentUser);
            alert("Foto de perfil atualizada!");
        };

        reader.onerror = function () {
            alert("Não foi possível abrir essa imagem.");
        };

        reader.readAsDataURL(file);
    });

    /* SALVAR DADOS PESSOAIS */

    const accountForm = document.getElementById("account-form");
    const accountMessage = document.getElementById("account-message");

    accountForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = nameInput.value.trim();
        const email = normalizeEmail(emailInput.value);
        const phone = phoneInput.value.trim();

        if (!name || !email || !phone) {
            showMessage(accountMessage, "Preencha todos os campos.", "error");
            return;
        }

        const updatedUsers = getUsers();

        const emailInUse = updatedUsers.some(function (user) {
            return String(user.id) !== String(currentUser.id) &&
                normalizeEmail(user.email) === email;
        });

        if (emailInUse) {
            showMessage(
                accountMessage,
                "Este e-mail já está sendo utilizado por outra conta.",
                "error"
            );
            return;
        }

        const index = updatedUsers.findIndex(function (user) {
            return String(user.id) === String(currentUser.id);
        });

        if (index === -1) {
            showMessage(accountMessage, "Conta não encontrada.", "error");
            return;
        }

        currentUser.name = name;
        currentUser.email = email;
        currentUser.phone = phone;

        updatedUsers[index] = currentUser;

        if (!saveUsers(updatedUsers)) {
            showMessage(
                accountMessage,
                "Não foi possível salvar suas alterações.",
                "error"
            );
            return;
        }

        session.name = currentUser.name;
        session.email = currentUser.email;

        sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));

        users = updatedUsers;
        renderUser();

        showMessage(
            accountMessage,
            "Informações atualizadas com sucesso!",
            "success"
        );
    });

    /* ALTERAR SENHA */

    const passwordForm = document.getElementById("password-form");
    const passwordMessage = document.getElementById("password-message");

    passwordForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const currentPassword = document.getElementById("current-password").value;
        const newPassword = document.getElementById("new-password").value;
        const confirmPassword = document.getElementById("confirm-new-password").value;

        if (newPassword.length < 8) {
            showMessage(
                passwordMessage,
                "A nova senha precisa ter pelo menos 8 caracteres.",
                "error"
            );
            return;
        }

        if (newPassword !== confirmPassword) {
            showMessage(
                passwordMessage,
                "A confirmação da nova senha não coincide.",
                "error"
            );
            return;
        }

        try {
            const currentHash = await hashPassword(currentPassword);

            if (currentHash !== currentUser.passwordHash) {
                showMessage(
                    passwordMessage,
                    "A senha atual está incorreta.",
                    "error"
                );
                return;
            }

            const newHash = await hashPassword(newPassword);

            const updatedUsers = getUsers();
            const index = updatedUsers.findIndex(function (user) {
                return String(user.id) === String(currentUser.id);
            });

            if (index === -1) {
                showMessage(passwordMessage, "Conta não encontrada.", "error");
                return;
            }

            currentUser.passwordHash = newHash;
            updatedUsers[index] = currentUser;

            if (!saveUsers(updatedUsers)) {
                showMessage(
                    passwordMessage,
                    "Não foi possível atualizar a senha.",
                    "error"
                );
                return;
            }

            users = updatedUsers;
            passwordForm.reset();

            showMessage(
                passwordMessage,
                "Senha alterada com sucesso!",
                "success"
            );

        } catch (error) {
            console.error("Erro ao alterar senha:", error);

            showMessage(
                passwordMessage,
                error.message || "Não foi possível alterar a senha.",
                "error"
            );
        }
    });

    /* MOSTRAR / ESCONDER SENHAS */

    document.querySelectorAll(".toggle-password").forEach(function (button) {

        button.addEventListener("click", function () {

            const input = document.getElementById(button.dataset.target);

            if (!input) return;

            const show = input.type === "password";

            input.type = show ? "text" : "password";
            button.classList.toggle("active", show);

            button.setAttribute(
                "aria-label",
                show ? "Ocultar senha" : "Mostrar senha"
            );

            button.setAttribute("aria-pressed", String(show));
        });
    });

    /* SAIR DA CONTA */

    document.getElementById("logout-button").addEventListener("click", function () {

        const confirmLogout = window.confirm("Deseja realmente sair da sua conta?");

        if (!confirmLogout) return;

        sessionStorage.removeItem(SESSION_KEY);
        window.location.href = "login.html";
    });

});
