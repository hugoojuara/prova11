
const inputTarefa = document.getElementById("tarefaInput");
    const btnAdicionar = document.getElementById("adicionarBtn");
        const listaTarefas = document.getElementById("listaTarefas");

function adicionarTarefa() {
  const textoTarefa = inputTarefa.value.trim();
    if (textoTarefa === "") return;


  const li = document.createElement("li");
            li.textContent = textoTarefa;
                li.addEventListener("click", () => {
                    li.classList.toggle("concluida");
  });


  const removerBtn = document.createElement("button");
            removerBtn.textContent = "Remover";
                removerBtn.classList.add("removeBtn");
                    removerBtn.addEventListener("click", (e) => {e.stopPropagation(); 
                        listaTarefas.removeChild(li);
  });

  li.appendChild(removerBtn);
     listaTarefas.appendChild(li);
          inputTarefa.value = "";
}

btnAdicionar.addEventListener("click", adicionarTarefa);
    inputTarefa.addEventListener("keypress", (e) => {if (e.key === "Enter") {adicionarTarefa();}
});