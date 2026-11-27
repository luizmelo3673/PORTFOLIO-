
const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);


// MENU MOBILE
const menu = $("#menu");
const menuBtn = $("#menuBtn");

menuBtn.addEventListener("click", () =>
    menuBtn.setAttribute("aria-expanded", menu.classList.toggle("aberto"))
);

$$("#menu a").forEach(a =>
    a.addEventListener("click", () => menu.classList.remove("aberto"))
);


// TROCA DE COR DE DESTAQUE
const temas = ["", "verde", "fogo"];

let t = Number(localStorage.getItem("tema")) || 0;

const aplicaTema = () => {
    document.documentElement.dataset.tema = temas[t];
    localStorage.setItem("tema", t);
};

aplicaTema();

$("#temaBtn").addEventListener("click", () => {
    t = (t + 1) % temas.length;
    aplicaTema();
});


// EFEITO DE DIGITAÇÃO
const frases = [
    "Desenvolvimento Web",
    "Programação em C",
    "Análise de Sistemas"
];

let f = 0;
let c = 0;
let apagando = false;

function digitar() {
    const frase = frases[f];

    $("#digitado").textContent = frase.slice(0, c);

    if (!apagando && c < frase.length) {
        c++;
    }

    else if (!apagando) {
        apagando = true;
        return setTimeout(digitar, 1200);
    }

    else if (c > 0) {
        c--;
    }

    else {
        apagando = false;
        f = (f + 1) % frases.length;
    }

    setTimeout(digitar, apagando ? 50 : 100);
}

digitar();


// REVELAR AO ROLAR + CONTADORES
function contar(el) {
    const alvo = +el.dataset.alvo;
    let n = 0;

    const id = setInterval(() => {
        n++;
        el.textContent = n;

        if (n >= alvo) {
            clearInterval(id);
        }

    }, 900 / alvo);
}

const obs = new IntersectionObserver(es => es.forEach(e => {

    if (!e.isIntersecting) return;

    e.target.classList.add("visivel");

    e.target.querySelectorAll("[data-alvo]").forEach(contar);

    obs.unobserve(e.target);

}), { threshold: 0.15 });

$$(".reveal").forEach(el => obs.observe(el));


// MENU ATIVO CONFORME A SEÇÃO
const links = [...$$("nav a")];

const espiao = new IntersectionObserver(es => es.forEach(e => {

    if (e.isIntersecting) {
        links.forEach(a =>
            a.classList.toggle(
                "ativo",
                a.getAttribute("href") === "#" + e.target.id
            )
        );
    }

}), { rootMargin: "-45% 0px -50% 0px" });

$$("main section").forEach(s => espiao.observe(s));


// BARRA DE PROGRESSO, BOTÃO DE TOPO E BRILHO DO MOUSE
addEventListener("scroll", () => {

    const h = document.documentElement;

    $("#progresso").style.width =
        (h.scrollTop / (h.scrollHeight - h.clientHeight) * 100) + "%";

    $("#topoBtn").classList.toggle("mostra", h.scrollTop > 500);

});

$("#topoBtn").addEventListener("click", () =>
    scrollTo({ top: 0 })
);

addEventListener("mousemove", e => {
    $("#glow").style.left = e.clientX + "px";
    $("#glow").style.top = e.clientY + "px";
});


// INCLINAÇÃO 3D NOS CARDS
$$(".tilt").forEach(card => {

    card.addEventListener("mousemove", e => {

        const r = card.getBoundingClientRect();

        const x = (e.clientX - r.left) / r.width - .5;
        const y = (e.clientY - r.top) / r.height - .5;

        card.style.transform =
            `perspective(700px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateY(-4px)`;

    });

    card.addEventListener("mouseleave", () =>
        card.style.transform = ""
    );

});


// CURIOSIDADES
const fatos = [

    "O pastor alemão foi desenvolvido na Alemanha no fim do século XIX.",

    "No tiro esportivo, foco e controle da respiração fazem tanta diferença quanto a técnica.",

    "Meu primeiro contato sério com programação foi na linguagem C.",

    "Adestrar um cão exige constância: treinos curtos e frequentes funcionam melhor."

];

$("#fatoBtn").addEventListener("click", () =>
    $("#fato").textContent = fatos[Math.floor(Math.random() * fatos.length)]
);


// FORMULÁRIO ABRE O E-MAIL
$("#form").addEventListener("submit", e => {

    e.preventDefault();

    const corpo =
        `${$("#fMsg").value}\n\n${$("#fNome").value} (${$("#fEmail").value})`;

    location.href =
        `mailto:luizmello011iwj@gmail.com?subject=${encodeURIComponent("Contato pelo portfólio")}&body=${encodeURIComponent(corpo)}`;

});


// PARTÍCULAS DE FUNDO
const cv = $("#fundo");
const ctx = cv.getContext("2d");

let W, H, pts = [];

function ajusta() {

    W = cv.width = innerWidth;
    H = cv.height = innerHeight;

    pts = Array.from(
        { length: Math.min(70, Math.floor(W / 18)) },

        () => ({
            x: Math.random() * W,
            y: Math.random() * H,
            vx: (Math.random() - .5) * .4,
            vy: (Math.random() - .5) * .4
        })
    );

}

ajusta();

addEventListener("resize", ajusta);


function anima() {

    ctx.clearRect(0, 0, W, H);

    const cor = getComputedStyle(document.documentElement)
        .getPropertyValue("--destaque")
        .trim();

    ctx.fillStyle = cor;
    ctx.strokeStyle = cor;

    pts.forEach((p, i) => {

        p.x = (p.x + p.vx + W) % W;
        p.y = (p.y + p.vy + H) % H;

        ctx.globalAlpha = .6;

        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.6, 0, 7);
        ctx.fill();

        for (let j = i + 1; j < pts.length; j++) {

            const d = Math.hypot(
                p.x - pts[j].x,
                p.y - pts[j].y
            );

            if (d < 120) {

                ctx.globalAlpha = (1 - d / 120) * .25;

                ctx.beginPath();
                ctx.moveTo(p.x, p.y);
                ctx.lineTo(pts[j].x, pts[j].y);
                ctx.stroke();

            }

        }

    });

    requestAnimationFrame(anima);

}

anima();


// ANO NO RODAPÉ
$("#ano").textContent = new Date().getFullYear();
