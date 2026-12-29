
// PRÁTICA DIGITAL
// Interatividade e navegação

document.addEventListener("DOMContentLoaded", () => {

    // Menu responsivo
    const menu = document.querySelector("#menu");
    const toggle = document.querySelector(".menu-toggle");
    const mobile = window.matchMedia("(max-width: 850px)");

    function fecharMenu() {
        menu.hidden = mobile.matches;
        toggle.setAttribute("aria-expanded", "false");
        toggle.textContent = "Menu";
    }

    fecharMenu();

    toggle.addEventListener("click", () => {
        const aberto = toggle.getAttribute("aria-expanded") === "true";

        menu.hidden = aberto;
        toggle.setAttribute("aria-expanded", String(!aberto));
        toggle.textContent = aberto ? "Menu" : "Fechar";
    });

    mobile.addEventListener("change", fecharMenu);

    menu.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", fecharMenu);
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            fecharMenu();
        }
    });

    // Destaque da seção atual
    const secoes = document.querySelectorAll("main section[id]");
    const links = menu.querySelectorAll("a");

    function atualizarMenu() {
        let atual = "inicio";

        secoes.forEach(secao => {
            if (secao.getBoundingClientRect().top <= 160) {
                atual = secao.id;
            }
        });

        links.forEach(link => {
            const ativo = link.getAttribute("href") === "#" + atual;

            link.style.fontWeight = ativo ? "700" : "400";
            link.style.color = ativo ? "#23483B" : "";

            if (ativo) {
                link.setAttribute("aria-current", "location");
            } else {
                link.removeAttribute("aria-current");
            }
        });
    }

    window.addEventListener("scroll", atualizarMenu, {
        passive: true
    });

    atualizarMenu();

    // Animações suaves
    const reduzirMovimento = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!reduzirMovimento && "IntersectionObserver" in window) {

        const elementos = document.querySelectorAll(
            ".servicos-grid article, .projetos-grid article, .processo li"
        );

        const observador = new IntersectionObserver(entradas => {

            entradas.forEach(entrada => {

                if (entrada.isIntersecting) {

                    entrada.target.animate(
                        [
                            {
                                opacity: 0.35,
                                transform: "translateY(18px)"
                            },
                            {
                                opacity: 1,
                                transform: "translateY(0)"
                            }
                        ],
                        {
                            duration: 550,
                            easing: "ease-out"
                        }
                    );

                    observador.unobserve(entrada.target);
                }

            });

        }, {
            threshold: 0.15
        });

        elementos.forEach(elemento => {
            observador.observe(elemento);
        });
    }

    // Ano automático no rodapé
    const rodape = document.querySelector("footer p");

    if (rodape) {
        rodape.textContent =
            "© " + new Date().getFullYear() +
            " Prática Digital. Todos os direitos reservados.";
    }

});
