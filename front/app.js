const API_URL = "/api/agendamentos";

const listaContainer = document.getElementById("lista-agendamentos");
const form = document.getElementById("agendamento-form");
const searchInput = document.getElementById("search-input");
const btnBuscar = document.getElementById("btn-buscar");

// Elementos de Controle do Modal
const modal = document.getElementById("modal-container");
const btnAbrirModal = document.getElementById("btn-abrir-modal");
const btnFecharModal = document.getElementById("btn-fechar-modal");
const btnCancelar = document.getElementById("btn-cancelar");

const inputId = document.getElementById("edit-id");
const inputNome = document.getElementById("paciente-nome");
const inputCpf = document.getElementById("paciente-cpf");
const inputMedico = document.getElementById("medico-nome");
const inputEspecialidade = document.getElementById("especialidade");
const selectTipo = document.getElementById("tipo");
const selectStatus = document.getElementById("status");
const formTitle = document.getElementById("form-title");

// Abrir e fechar popup
btnAbrirModal.addEventListener("click", () => {
    resetForm();
    openModal();
});
btnFecharModal.addEventListener("click", closeModal);
btnCancelar.addEventListener("click", closeModal);

function openModal() {
    modal.classList.add("active");
}

function closeModal() {
    modal.classList.remove("active");
}

// Função de Debounce para evitar sobrecarregar o MongoDB a cada letra digitada
function debounce(funcao, atraso) {
    let temporizador;
    return function (...args) {
        clearTimeout(temporizador);
        temporizador = setTimeout(() => funcao.apply(this, args), atraso);
    };
}

// READ: Carregar agendamentos (Listagem e Busca)
async function carregarAgendamentos(busca = "") {
    const url = busca ? `${API_URL}?busca=${encodeURIComponent(busca)}` : API_URL;
    try {
        const resposta = await fetch(url);
        const dados = await resposta.json();
        render(dados);
    } catch (err) {
        console.error("Erro ao buscar dados da API:", err);
    }
}

// Renderizar os cards na tela
function render(dados) {
    listaContainer.innerHTML = "";
    if (!dados || dados.length === 0) {
        listaContainer.innerHTML = "<p style='color:#7DBBAF; grid-column: 1/-1; text-align:center; padding: 40px;'>Nenhum documento encontrado no Atlas.</p>";
        return;
    }

    dados.forEach((doc) => {
        const item = document.createElement("div");
        item.className = "agendamento-item";
        item.innerHTML = `
            <div>
                <h3>${doc.paciente.nome} <span class="badge badge-status">${doc.status}</span></h3>
                <p><strong>CPF:</strong> ${doc.paciente.cpf}</p>
                <p><strong>Tipo:</strong> ${doc.tipo}</p>
                <p><strong>Médico:</strong> ${doc.medico.nome}</p>
                <p><strong>Especialidade:</strong> ${doc.especialidade}</p>
            </div>
            <div>
                <p class="object-id">ID NoSQL: ${doc._id}</p>
                <div class="actions">
                    <button class="btn-sm btn-edit" onclick="carregarEdicao('${doc._id}', '${doc.paciente.nome}', '${doc.paciente.cpf}', '${doc.medico.nome}', '${doc.especialidade}', '${doc.tipo}', '${doc.status}')">Editar</button>
                    <button class="btn-sm btn-del" onclick="deletarDocumento('${doc._id}')">Deletar</button>
                </div>
            </div>
        `;
        listaContainer.appendChild(item);
    });
}

// CREATE / UPDATE: Salvar formulário
form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const id = inputId.value;

    const payload = {
        paciente: { nome: inputNome.value, cpf: inputCpf.value },
        medico: { nome: inputMedico.value },
        especialidade: inputEspecialidade.value,
        tipo: selectTipo.value,
        status: selectStatus.value,
    };

    try {
        if (id) {
            await fetch(`${API_URL}/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });
        } else {
            await fetch(API_URL, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });
        }
        closeModal();
        carregarAgendamentos();
    } catch (err) {
        console.error("Erro ao salvar documento:", err);
    }
});

// Preparar modal para edição
window.carregarEdicao = function (id, nome, cpf, medico, especialidade, tipo, status) {
    inputId.value = id;
    inputNome.value = nome;
    inputCpf.value = cpf;
    inputMedico.value = medico;
    inputEspecialidade.value = especialidade;
    selectTipo.value = tipo;
    selectStatus.value = status;

    formTitle.innerText = "Editar no MongoDB";
    openModal();
};

// DELETE: Remover do banco de dados
window.deletarDocumento = async function (id) {
    if (confirm("Deseja apagar esse registro do MongoDB Atlas?")) {
        try {
            await fetch(`${API_URL}/${id}`, { method: "DELETE" });
            carregarAgendamentos();
        } catch (err) {
            console.error("Erro ao deletar documento:", err);
        }
    }
};

// Escuta o evento de digitação (input) para busca em tempo real com debounce
searchInput.addEventListener(
    "input",
    debounce((e) => {
        carregarAgendamentos(e.target.value);
    }, 300),
);

// Mantém o clique no botão caso prefira usar o clique
btnBuscar.addEventListener("click", () => {
    carregarAgendamentos(searchInput.value);
});

// Resetar estados do formulário
function resetForm() {
    form.reset();
    inputId.value = "";
    formTitle.innerText = "Novo Agendamento";
}

// Inicialização da página
carregarAgendamentos();
