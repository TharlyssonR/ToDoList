const input = document.querySelector(".input-tarefa");
const botao = document.querySelector(".adicionar-btn");
const lista = document.querySelector(".lista-tarefas");

function adicionarTarefa(textoRecebido = null, concluida = false) {

    const texto = textoRecebido || input.value.trim();

    if(texto === ""){
        alert("Digite alguma coisa!");
        return;
    }

    const li = document.createElement("li");
    li.textContent = texto;

    if(concluida){
        li.classList.add("concluida");
    }

    const botaoConcluir = document.createElement("button");
    botaoConcluir.textContent = "Concluir";
    botaoConcluir.classList.add("btn-concluir");

    botaoConcluir.addEventListener("click", function(){
        li.classList.toggle("concluida");
        salvarTarefas();
    });

    const botaoExcluir = document.createElement("button");
    botaoExcluir.textContent = "Excluir";
    botaoExcluir.classList.add("btn-excluir");

    botaoExcluir.addEventListener("click", function(){
        li.remove();
        salvarTarefas();
    });

    li.appendChild(botaoConcluir);
    li.appendChild(botaoExcluir);

    lista.appendChild(li);

    input.value = "";

    salvarTarefas();
}

function salvarTarefas(){

    const tarefas = [];

    const itens = lista.querySelectorAll("li");

    itens.forEach(function(li){

        tarefas.push({
            texto: li.firstChild.textContent,
            concluida: li.classList.contains("concluida")
        });

    });

    localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

function carregarTarefas(){

    const tarefasSalvas = localStorage.getItem("tarefas");

    if(tarefasSalvas){

        const tarefas = JSON.parse(tarefasSalvas);

        tarefas.forEach(function(tarefa){
            adicionarTarefa(tarefa.texto, tarefa.concluida);
        });
    }
}

botao.addEventListener("click", function(){
    adicionarTarefa();
});

input.addEventListener("keypress", function(event){
    if(event.key === "Enter"){
        adicionarTarefa();
    }
});

carregarTarefas();

