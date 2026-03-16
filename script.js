const SUPABASE_URL = "https://yspwhisukjpzclphlian.supabase.co";
const SUPABASE_KEY = "sb_publishable_kU4BLZzFsCGF5uWAnAv-ew_dYPNG3Tw";

const headers = {
    "Content-Type": "application/json",
    "apikey": SUPABASE_KEY,
    "Authorization": `Bearer ${SUPABASE_KEY}`
};

// CARREGAR AVISOS
async function carregarAvisos() {
    const response = await fetch(`${SUPABASE_URL}/rest/v1/avisos?select=*`, {
        headers
    });

    const dados = await response.json();
    const avisosDiv = document.getElementById("avisos");
    avisosDiv.innerHTML = "";

    dados.reverse().forEach(aviso => {
        const data = new Date(aviso.data_publicacao).toLocaleDateString("pt-BR");

        avisosDiv.innerHTML += `
            <div class="aviso">
                <h3>${aviso.titulo}</h3>
                <small>Publicado em: ${data}</small>
                <p>${aviso.conteudo}</p>
                <button onclick="excluirAviso(${aviso.id})">Excluir</button>
            </div>
        `;
    });
}

// ADICIONAR AVISO
async function adicionarAviso() {
    const titulo = document.getElementById("titulo").value;
    const conteudo = document.getElementById("conteudo").value;

    if (!titulo || !conteudo) {
        alert("Preencha todos os campos!");
        return;
    }

    await fetch(`${SUPABASE_URL}/rest/v1/avisos`, {
        method: "POST",
        headers: {
            ...headers,
            "Prefer": "return=minimal"
        },
        body: JSON.stringify({ titulo, conteudo })
    });

    document.getElementById("titulo").value = "";
    document.getElementById("conteudo").value = "";

    carregarAvisos();
}

// EXCLUIR AVISO
async function excluirAviso(id) {
    if (!confirm("Deseja realmente excluir este aviso?")) return;

    await fetch(`${SUPABASE_URL}/rest/v1/avisos?id=eq.${id}`, {
        method: "DELETE",
        headers
    });

    carregarAvisos();
}

function filtrarAvisos() {
    const termo = document.getElementById("pesquisa").value.toLowerCase();
    const avisos = document.querySelectorAll(".aviso");

    avisos.forEach(aviso => {
        const texto = aviso.innerText.toLowerCase();
        aviso.style.display = texto.includes(termo) ? "block" : "none";
    });
}

//aba
function abrirAba(idAba) {
    const abas = document.querySelectorAll(".conteudo-aba");
    const botoes = document.querySelectorAll(".aba");

    abas.forEach(aba => aba.classList.remove("ativa"));
    botoes.forEach(botao => botao.classList.remove("ativa"));

    document.getElementById(idAba).classList.add("ativa");

    if (idAba === "novoAviso") {
        botoes[0].classList.add("ativa");
    } else {
        botoes[1].classList.add("ativa");
    }
}

// CARREGAR AO ABRIR
carregarAvisos();