function atualizarPimenta() {
    let pimenta = document.getElementById("pimenta");
    let valorPimenta = document.getElementById("valor-pimenta");

    valorPimenta.textContent = pimenta.value;
}

function converterPreco(valor) {
    return Number(valor.replace(",", "."));
}

function limparErros() {
    let mensagens = document.getElementById("mensagens");

    mensagens.textContent = "";

    let campos = document.querySelectorAll(".erro");

    campos.forEach(function(campo) {
        campo.classList.remove("erro");
    });
}

function mostrarErro(texto) {
    let mensagens = document.getElementById("mensagens");
    let paragrafo = document.createElement("p");

    paragrafo.textContent = texto;

    mensagens.appendChild(paragrafo);
}

function buscarRadio(nomeGrupo) {
    let opcoes = document.querySelectorAll(
        'input[name="' + nomeGrupo + '"]'
    );

    let selecionado = null;

    opcoes.forEach(function(opcao) {
        if (opcao.checked) {
            selecionado = opcao;
        }
    });

    return selecionado;
}

function atualizarResumo() {
    let lista = document.getElementById("lista");
    let contador = document.getElementById("contador");
    let totalGeral = document.getElementById("totalGeral");

    let pedidos = document.querySelectorAll(".card-pedido");
    let total = 0;

    pedidos.forEach(function(pedido) {
        total = total + Number(pedido.dataset.subtotal);
    });

    contador.textContent = "Pedidos registrados: " + pedidos.length;

    totalGeral.textContent = "Total geral: R$ " +
        total.toFixed(2).replace(".", ",");

    if (pedidos.length === 0) {
        lista.textContent = "";

        let mensagem = document.createElement("p");
        mensagem.textContent = "Nenhum pedido registrado";

        lista.appendChild(mensagem);
    }
}

function adicionarPedido() {

    limparErros();

    let nome = document.getElementById("nome");
    let telefone = document.getElementById("tel");
    let lanche = document.getElementById("lanche");
    let quantidade = document.getElementById("quant");
    let horario = document.getElementById("horario");
    let observacoes = document.getElementById("obser");

    let tamanho = buscarRadio("tamanho");
    let entrega = buscarRadio("entrega");

    let valido = true;

    if (nome.value.trim() === "") {
        mostrarErro("Informe o nome do cliente.");
        nome.classList.add("erro");
        valido = false;
    }

    if (lanche.value === "") {
        mostrarErro("Selecione um lanche.");
        lanche.classList.add("erro");
        valido = false;
    }

    if (tamanho === null) {
        mostrarErro("Selecione o tamanho do lanche.");
        document.querySelector(".tamanho").classList.add("erro");
        valido = false;
    }

    if (entrega === null) {
        mostrarErro("Selecione a forma de entrega.");
        document.querySelector(".modo").classList.add("erro");
        valido = false;
    }

    if (horario.value === "") {
        mostrarErro("Informe o horário do pedido.");
        horario.classList.add("erro");
        valido = false;
    }

    if (quantidade.value === "" ||
        Number(quantidade.value) < 1 ||
        Number(quantidade.value) > 10) {

        mostrarErro("A quantidade deve ser entre 1 e 10.");
        quantidade.classList.add("erro");
        valido = false;
    }

    if (valido === false) {
        return;
    }

    console.log("Passou pela validação!");

    let precoLanche = converterPreco(
        lanche.options[lanche.selectedIndex].dataset.preco
    );

    let precoTamanho = converterPreco(tamanho.dataset.preco);

    let adicionais = document.querySelectorAll(
        'input[name="adicional"]:checked'
    );

    let precoAdicionais = 0;

    adicionais.forEach(function(adicional) {
        precoAdicionais = precoAdicionais + converterPreco(adicional.dataset.preco);
    });

    let qtd = Number(quantidade.value);

    let subtotal = (precoLanche + precoTamanho + precoAdicionais) * qtd;

    let card = document.createElement("article");

    card.classList.add("card-pedido");
    card.dataset.subtotal = subtotal.toFixed(2);

    let titulo = document.createElement("h3");

    titulo.textContent = nome.value + " - " + lanche.value + " (" + tamanho.value + ")";

    card.appendChild(titulo);

    let informacoes = document.createElement("p");

    informacoes.textContent = "Quantidade: " + qtd;

    if (telefone.value.trim() !== "") {
        informacoes.textContent = informacoes.textContent + " | Telefone: " + telefone.value;
    }

    informacoes.textContent = informacoes.textContent + " | Entrega: " + entrega.value + " | Horário: " + horario.value;
    card.appendChild(informacoes);

    let pimenta = document.getElementById("pimenta");
    let textoPimenta = document.createElement("p");

    textoPimenta.textContent = "Nível de pimenta: " + pimenta.value;

    card.appendChild(textoPimenta);

    if (adicionais.length > 0) {
        let tituloAdicionais = document.createElement("p");

        tituloAdicionais.textContent = "Adicionais:";
        card.appendChild(tituloAdicionais);

        let listaAdicionais = document.createElement("ul");

        adicionais.forEach(function(adicional) {
            let item = document.createElement("li");

            item.textContent = adicional.value;

            listaAdicionais.appendChild(item);
        });

        card.appendChild(listaAdicionais);
    }

    if (observacoes.value.trim() !== "") {
        let textoObservacoes = document.createElement("p");

        textoObservacoes.textContent = "Observações: " + observacoes.value;

        card.appendChild(textoObservacoes);
    }

    let valor = document.createElement("p");

    valor.textContent = "Subtotal: R$ " + subtotal.toFixed(2).replace(".", ",");

    card.appendChild(valor);

    let botaoPronto = document.createElement("button");

    botaoPronto.type = "button";
    botaoPronto.textContent = "Pronto";

    botaoPronto.addEventListener("click", function() {
        card.classList.toggle("pronto");

        if (card.classList.contains("pronto")) {
            botaoPronto.textContent = "Desfazer";
        } else {
            botaoPronto.textContent = "Pronto";
        }
    });

    card.appendChild(botaoPronto);

    let botaoRemover = document.createElement("button");

    botaoRemover.type = "button";
    botaoRemover.textContent = "Remover";

    botaoRemover.addEventListener("click", function() {
        card.remove();
        atualizarResumo();
    });

    card.appendChild(botaoRemover);

    let lista = document.getElementById("lista");

    if (lista.children.length === 1 && lista.children[0].tagName === "P") {
        lista.removeChild(lista.children[0]);
    }

    lista.appendChild(card);
    console.log("Pedido adicionado à lista!");

    atualizarResumo();

    document.getElementById("pedido").reset();

    document.getElementById("valor-pimenta").textContent = "0";

    nome.focus();
}

function limparFormulario() {
    limparErros();

    document.getElementById("valor-pimenta").textContent = "0";
}

function iniciar() {

    document.getElementById("pimenta").addEventListener(
        "input", atualizarPimenta
    );

    document.getElementById("btnAdicionar").addEventListener(
        "click", adicionarPedido
    );

    document.getElementById("pedido").addEventListener(
        "reset", limparFormulario
    );

    atualizarResumo();
}

iniciar();