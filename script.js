// Dicas sobre o uso correto da tecnologia

const botaoDica = document.getElementById("botaoDica");
const dica = document.getElementById("dica");

const dicas = [
    "💡 Use a tecnologia para aprender coisas novas.",
    "🔒 Nunca compartilhe suas senhas com outras pessoas.",
    "📰 Confira a fonte antes de compartilhar uma notícia.",
    "⏰ Faça pausas durante o uso prolongado de telas.",
    "🛡️ Mantenha seus aplicativos e sistemas atualizados."
];

let indice = 0;

botaoDica.addEventListener("click", function () {

    dica.textContent = dicas[indice];

    indice++;

    if (indice >= dicas.length) {
        indice = 0;
    }
});


// Mensagem de segurança

const botaoSeguranca = document.getElementById("botaoSeguranca");
const mensagemSeguranca = document.getElementById("mensagemSeguranca");

botaoSeguranca.addEventListener("click", function () {

    mensagemSeguranca.textContent =
        "🛡️ Regra principal: nunca informe sua senha ou código de segurança para outras pessoas.";
});
// Dicas sobre o uso correto da tecnologia

const botaoDica = document.getElementById("botaoDica");
const dica = document.getElementById("dica");

const dicas = [
    "💡 Use a tecnologia para aprender coisas novas.",
    "🔒 Nunca compartilhe suas senhas com outras pessoas.",
    "📰 Confira a fonte antes de compartilhar uma notícia.",
    "⏰ Faça pausas durante o uso prolongado de telas.",
    "🛡️ Mantenha seus aplicativos e sistemas atualizados."
];

let indice = 0;

botaoDica.addEventListener("click", function () {

    dica.textContent = dicas[indice];

    indice++;

    if (indice >= dicas.length) {
        indice = 0;
    }
});


// Mensagem de segurança

const botaoSeguranca = document.getElementById("botaoSeguranca");
const mensagemSeguranca = document.getElementById("mensagemSeguranca");

botaoSeguranca.addEventListener("click", function () {

    mensagemSeguranca.textContent =
        "🛡️ Regra principal: nunca informe sua senha ou código de segurança para outras pessoas.";
});

