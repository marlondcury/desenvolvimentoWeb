function mudarFundo(){
    const valor = parseInt(Math.random()*10)
    if(valor % 3 == 0){
        document.bgColor = 'lightgreen';
    }
    else{
        document.bgColor = 'lightgrey';
    }
}

function trocarTexto(){
    let par = document.getElementById('texto');
    par.innerHTML = " Texto modificado";
}

function resetarPagina(){
    location.reload();
}

function carregarImagem(){
    const img = document.getElementById('imagem');
    img.src = 'imagens/arquitetura.png';
    //img.width=200;
}

function desaparecerImagem(){
    const img = document.getElementById('imagem');
    img.src = ''
}

function verTexto(){
    const info = document.getElementById('este');
    info.style.display = 'contents';
}

function esconderTexto(){
        const info = document.getElementById('este');
        info.style.display = 'none';

}

function carregarPagina(){
    const reset = document.getElementById('reset');
    reset.style.backgroundColor = 'red'

}

function tabelar(){
    const tab = document.getElementById('tabela');
    tab.border = '1';
    tab.style.backgroundColor = 'goldenrod';
}

function destacar(){
   const campo = document.querySelector("input[type = 'text']");
   campo.style.backgroundColor = 'bisque'
}


function limpar(){
   const campo = document.querySelector("input[type = 'text']");
   campo.style.backgroundColor = 'white'
}

function estiloTabela(){
    const tab = document.getElementById('tabela');
    tab.className = 'table';
}

function voltarTabela(){
    const tab = document.getElementById('tabela');
    //tab.className = 'table2';
    tab.classList.remove('table');
}

function manipularLista(){
    const lista = document.getElementById('lista');
    const item = lista.lastElementChild;
    //item.style.backgroundColor = ' red'
    let novoItem = document.createElement("li");
    let texto = document.createTextNode('Item X');
    novoItem.appendChild(texto);
    lista.appendChild(novoItem)
}