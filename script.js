// CONFIGURAÇÃO DO SUPABASE
const SUPABASE_URL = "https://yspwhisukjpzclphlian.supabase.co";
const SUPABASE_KEY = "sb_publishable_kU4BLZzFsCGF5uWAnAv-ew_dYPNG3Tw";

const headers = {
    "Content-Type": "application/json",
    "apikey": SUPABASE_KEY,
    "Authorization": `Bearer ${SUPABASE_KEY}`
};

//login de acesso
async function login() {
    const email = document.getElementById("email").value;
    const senha = document.getElementById("senha").value;

    const { data, error } = await supabase.auth.signInWithPassword({
        email: email,
        password: senha
    });

    if (error) {
        alert("Erro no login");
        return;
    }

    verificarPerfil();
}

//verificar se é D ou E
async function verificarPerfil() {
    const user = (await supabase.auth.getUser()).data.user;
    if (!user) return;

    const { data } = await supabase
        .from("perfis")
        .select("tipo")
        .eq("id", user.id)
        .single();

    document.getElementById("tipoUsuario").innerText =
        "Tipo de usuário: " + data.tipo;

    if (data.tipo === "aluno") {
        document.querySelector(".formulario").style.display = "none";
    }
}
verificarPerfil();

// CARREGAR AVISOS
async function carregarAvisos() {
    const response = await fetch(`${SUPABASE_URL}/rest/v1/avisos?select=*`, {
        headers: headers
    });

    const dados = await response.json();
    const avisosDiv = document.getElementById("avisos");
    avisosDiv.innerHTML = "";

    dados.forEach(aviso => {
    avisosDiv.innerHTML += `
        <div class="aviso">
            <h3>${aviso.titulo}</h3>
            <p>${aviso.conteudo}</p>
            <button onclick="excluirAviso(${aviso.id})">Excluir</button>
        </div>
    `;})
};

// ADICIONAR AVISO
async function adicionarAviso() {
    const titulo = document.getElementById("titulo").value;
    const conteudo = document.getElementById("conteudo").value;

    if (titulo === "" || conteudo === "") {
        alert("Preencha todos os campos!");
        return;
    }

    await fetch(`${SUPABASE_URL}/rest/v1/avisos`, {
        method: "POST",
        headers: headers,
        body: JSON.stringify({
            titulo: titulo,
            conteudo: conteudo
        })
    });

    document.getElementById("titulo").value = "";
    document.getElementById("conteudo").value = "";

    carregarAvisos();
}

// INICIAR
carregarAvisos();

//excluir avisos
async function excluirAviso(id) {
    const confirmar = confirm("Deseja realmente excluir este aviso?");
    if (!confirmar) return;

    await fetch(`${SUPABASE_URL}/rest/v1/avisos?id=eq.${id}`, {
        method: "DELETE",
        headers: headers
    });

    carregarAvisos();
}
