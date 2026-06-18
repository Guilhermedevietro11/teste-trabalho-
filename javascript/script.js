function abrirProduto(nome, sabores, preco) {

    document.getElementById("nomeProduto").innerText = nome;
    document.getElementById("precoProduto").innerText = "R$ " + preco;

    let lista = document.getElementById("listaSabores");
    lista.innerHTML = "";

    sabores.forEach(function(sabor) {
        let option = document.createElement("option");
        option.value = sabor;
        option.text = sabor;
        lista.appendChild(option);
    });

    document.getElementById("modal").style.display = "flex";

    atualizarLinkWhats();
}

function atualizarLinkWhats() {

    let produto = document.getElementById("nomeProduto").innerText;
    let sabor = document.getElementById("listaSabores").value;

    let mensagem =
        `Olá! Gostaria de fazer um pedido.\n\nProduto: ${produto}\nSabor: ${sabor}`;

    let numero = "5511953132924";

    document.querySelector(".btn-whats").href =
        `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;
}

document.getElementById("listaSabores").addEventListener("change", atualizarLinkWhats);

function fecharModal() {
    document.getElementById("modal").style.display = "none";
}

window.onclick = function(event) {
    let modal = document.getElementById("modal");

    if (event.target == modal) {
        fecharModal();
    }
}