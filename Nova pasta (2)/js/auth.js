
/* =========================================
   DAS CASINHA FC | SISTEMA DE AUTENTICAÇÃO
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const STORAGE_KEY = "dasCasinhaUsers";
    const SESSION_KEY = "dasCasinhaSession";

    /* =====================================
       ANO AUTOMÁTICO
    ===================================== */

    const year = document.getElementById("auth-year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }

    /* =====================================
       MENSAGENS
    ===================================== */

    function showMessage(element, message, type) {

        if (!element) return;

        element.textContent = message;
        element.className = "auth-message " + type;
    }

    /* =====================================
       NORMALIZAR E-MAIL
    ===================================== */

    function normalizeEmail(email) {

        return String(email || "")
            .trim()
            .toLowerCase();
    }

    /* =====================================
       RECUPERAR USUÁRIOS
    ===================================== */

    function getUsers() {

        try {

            const saved = localStorage.getItem(STORAGE_KEY);

            if (!saved) return [];

            const users = JSON.parse(saved);

            return Array.isArray(users) ? users : [];

        } catch (error) {

            console.error("Erro ao recuperar usuários:", error);

            return [];
        }
    }

    /* =====================================
       SALVAR USUÁRIOS
    ===================================== */

    function saveUsers(users) {

        try {

            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(users)
            );

            return true;

        } catch (error) {

            console.error("Erro ao salvar usuários:", error);

            return false;
        }
    }

    /* =====================================
       GERAR HASH DA SENHA
    ===================================== */

    async function hashPassword(password) {

        if (
            !window.crypto ||
            !window.crypto.subtle
        ) {

            throw new Error(
                "Não foi possível acessar a criptografia. Abra pelo Live Server."
            );
        }

        const data = new TextEncoder().encode(password);

        const hash = await window.crypto.subtle.digest(
            "SHA-256",
            data
        );

        return Array.from(new Uint8Array(hash))
            .map(byte => byte.toString(16).padStart(2, "0"))
            .join("");
    }

    /* =====================================
       MOSTRAR / ESCONDER SENHA
    ===================================== */

    document.querySelectorAll(".toggle-password").forEach(function (button) {

        button.addEventListener("click", function () {

            const targetId = button.dataset.target;

            const input = document.getElementById(targetId);

            if (!input) return;

            const show = input.type === "password";

            input.type = show ? "text" : "password";

            button.classList.toggle("active", show);

            button.setAttribute(
                "aria-label",
                show ? "Ocultar senha" : "Mostrar senha"
            );

            button.setAttribute(
                "aria-pressed",
                String(show)
            );

        });

    });

    /* =====================================
       CADASTRO
    ===================================== */

    const registerForm = document.getElementById("register-form");

    if (registerForm) {

        registerForm.addEventListener("submit", async function (event) {

            event.preventDefault();

            const message = document.getElementById("register-message");

            const name = document
                .getElementById("register-name")
                .value.trim();

            const email = normalizeEmail(
                document.getElementById("register-email").value
            );

            const phone = document
                .getElementById("register-phone")
                .value.trim();

            const role = document
                .getElementById("register-role").value;

            const password = document
                .getElementById("register-password").value;

            const confirm = document
                .getElementById("register-confirm").value;

            const terms = document
                .getElementById("register-terms").checked;

            /* VALIDAR CAMPOS */

            if (!name || !email || !phone) {

                showMessage(
                    message,
                    "Preencha todos os campos.",
                    "error"
                );

                return;
            }

            if (!["torcedor", "jogador"].includes(role)) {

                showMessage(
                    message,
                    "Tipo de conta inválido.",
                    "error"
                );

                return;
            }

            if (password.length < 8) {

                showMessage(
                    message,
                    "A senha precisa ter pelo menos 8 caracteres.",
                    "error"
                );

                return;
            }

            if (password !== confirm) {

                showMessage(
                    message,
                    "As senhas não coincidem.",
                    "error"
                );

                return;
            }

            if (!terms) {

                showMessage(
                    message,
                    "Você precisa aceitar os termos.",
                    "error"
                );

                return;
            }

            /* VERIFICAR E-MAIL EXISTENTE */

            const users = getUsers();

            const alreadyExists = users.some(function (user) {

                return normalizeEmail(user.email) === email;

            });

            if (alreadyExists) {

                showMessage(
                    message,
                    "Este e-mail já possui cadastro. Faça login.",
                    "error"
                );

                return;
            }

            /* CRIAR CONTA */

            try {

                const passwordHash = await hashPassword(password);

                const newUser = {

                    id: Date.now().toString(),

                    name: name,

                    email: email,

                    phone: phone,

                    role: role,

                    passwordHash: passwordHash,

                    createdAt: new Date().toISOString()

                };

                users.push(newUser);

                const saved = saveUsers(users);

                if (!saved) {

                    showMessage(
                        message,
                        "Não foi possível salvar o cadastro no navegador.",
                        "error"
                    );

                    return;
                }

                showMessage(
                    message,
                    "Cadastro realizado com sucesso! Redirecionando...",
                    "success"
                );

                registerForm.reset();

                setTimeout(function () {

                    window.location.href = "login.html";

                }, 1500);

            } catch (error) {

                console.error("Erro no cadastro:", error);

                showMessage(
                    message,
                    error.message || "Erro ao realizar cadastro.",
                    "error"
                );
            }

        });

    }

    /* =====================================
       LOGIN
    ===================================== */

    const loginForm = document.getElementById("login-form");

    if (loginForm) {

        loginForm.addEventListener("submit", async function (event) {

            event.preventDefault();

            const message = document.getElementById("login-message");

            const email = normalizeEmail(
                document.getElementById("login-email").value
            );

            const password = document
                .getElementById("login-password").value;

            if (!email || !password) {

                showMessage(
                    message,
                    "Informe seu e-mail e sua senha.",
                    "error"
                );

                return;
            }

            try {

                const users = getUsers();

                /* LOCALIZAR USUÁRIO */

                const user = users.find(function (item) {

                    return normalizeEmail(item.email) === email;

                });

                if (!user) {

                    showMessage(
                        message,
                        "E-mail ou senha incorretos.",
                        "error"
                    );

                    return;
                }

                /* VERIFICAR HASH */

                if (!user.passwordHash) {

                    showMessage(
                        message,
                        "Esta conta não possui uma senha válida. Entre em contato com o administrador.",
                        "error"
                    );

                    return;
                }

                const passwordHash = await hashPassword(password);

                if (passwordHash !== user.passwordHash) {

                    showMessage(
                        message,
                        "E-mail ou senha incorretos.",
                        "error"
                    );

                    return;
                }

                /* CRIAR SESSÃO */

                const session = {

                    id: user.id,

                    name: user.name,

                    email: user.email,

                    role: user.role,

                    loggedAt: new Date().toISOString()

                };

                sessionStorage.setItem(
                    SESSION_KEY,
                    JSON.stringify(session)
                );

                showMessage(
                    message,
                    "Login realizado com sucesso! Redirecionando...",
                    "success"
                );

                /* IR PARA MINHA CONTA */

                setTimeout(function () {

                    window.location.href = "minha-conta.html";

                }, 1000);

            } catch (error) {

                console.error("Erro no login:", error);

                showMessage(
                    message,
                    error.message || "Não foi possível realizar o login.",
                    "error"
                );
            }

        });

    }

});
