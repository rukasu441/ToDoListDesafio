const form = document.querySelector("#task-form");
const taskInput = document.querySelector("#task-input");
const searchInput = document.querySelector("#search-input");
const filterSelect = document.querySelector("#filter-select");
const taskList = document.querySelector("#task-list");
const emptyMsg = document.querySelector("#empty-msg");
const counter = document.querySelector("#counter");


let tarefas = [];
try {
  tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];
} catch (erro) {
  tarefas = [];
}

function salvar() {
  localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

function criarBotao(classe, icone, titulo, acao) {
  const botao = document.createElement("button");
  botao.type = "button";
  botao.className = "icon-btn " + classe;
  botao.title = titulo;
  botao.setAttribute("aria-label", titulo);
  botao.innerHTML = '<i class="fa-solid ' + icone + '"></i>';
  botao.addEventListener("click", acao);
  return botao;
}


function criarItem(tarefa) {
  const li = document.createElement("li");
  li.className = "task" + (tarefa.feita ? " done" : "");

  const texto = document.createElement("span");
  texto.className = "text";
  texto.textContent = tarefa.texto;

  const concluir = criarBotao("check", "fa-check", "Marcar como feita", () => {
    tarefa.feita = !tarefa.feita;
    salvar();
    render();
  });

  const editar = criarBotao("edit", "fa-pen", "Editar tarefa", () => {
    const novoTexto = prompt("Editar tarefa:", tarefa.texto);
    if (novoTexto !== null && novoTexto.trim() !== "") {
      tarefa.texto = novoTexto.trim();
      salvar();
      render();
    }
  });

  const excluir = criarBotao("delete", "fa-trash", "Excluir tarefa", () => {
    tarefas = tarefas.filter((t) => t.id !== tarefa.id);
    salvar();
    render();
  });

  li.append(concluir, texto, editar, excluir);
  return li;
}


function render() {
  const busca = searchInput.value.trim().toLowerCase();
  const filtro = filterSelect.value;

  const visiveis = tarefas.filter((t) => {
    const passaBusca = t.texto.toLowerCase().includes(busca);
    const passaFiltro =
      filtro === "todas" || (filtro === "feitas" ? t.feita : !t.feita);
    return passaBusca && passaFiltro;
  });

  taskList.innerHTML = "";
  visiveis.forEach((t) => taskList.appendChild(criarItem(t)));
  emptyMsg.hidden = visiveis.length > 0;

  const pendentes = tarefas.filter((t) => !t.feita).length;
  counter.textContent =
    pendentes + (pendentes === 1 ? " tarefa a fazer" : " tarefas a fazer");
}


form.addEventListener("submit", (evento) => {
  evento.preventDefault();
  const texto = taskInput.value.trim();
  if (texto === "") return;

  tarefas.push({ id: Date.now(), texto: texto, feita: false });
  salvar();
  taskInput.value = "";
  render();
});


searchInput.addEventListener("keyup", render);
filterSelect.addEventListener("change", render);

render();
