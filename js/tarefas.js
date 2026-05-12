var nhorta = 0; // Contador para as hortas
var sourcehorta = ""; // Fonte da imagem da horta
var tamanhohorta = "50px"; // Tamanho padrão da horta
var rotacao = 0;



window.onload = function() {
    redimensionarVaranda();

    carregarHortas(); // Carrega as hortas salvas ao carregar a página

    carregarRotacoes();

    // Event listeners para ações no modal
    document.getElementById("butaofecharsim").onclick = function() {
        fecharoverlaysim();
    };
    document.getElementById("butaoformi").onclick = function() {
        abriroverlaysim();
    };
    document.getElementById("butaoadd").onclick = function() {
        adicionarHorta();
    };

    window.onkeydown = function (event) {
        moverhorta(event.key)
    }

    window.onkeyup = function (event) {
        rodarhorta(event.key)
    }

    // Ajuste do tamanho da horta com o slider
    document.getElementById("slidersim").oninput = function() {
        var slidervalue = parseInt(document.getElementById("slidersim").value);
        ftamanhohorta(slidervalue);
    };

    // Seleção do tipo de horta
    document.getElementById("butao-hidroponia").onclick = function() {
        tipohorta = 1;
        fhidroponia();
        botaoselecionado(this);
    };
    document.getElementById("butao-canteiro").onclick = function() {
        tipohorta = 2;
        fcanteiro();
        botaoselecionado(this);
    };
    document.getElementById("butao-vaso").onclick = function() {
        tipohorta = 3;
        fvaso();
        botaoselecionado(this);
    };
    document.getElementById("butao-jardimvert").onclick = function() {
        tipohorta = 4;
        fjardimvert();
        botaoselecionado(this);
    };

    // Função para eliminar hortas
    document.getElementById("butaoeliminarultima").onclick = function() {
        eliminarUltimaHorta();
    };
    document.getElementById("butaoeliminartodas").onclick = function() {
        eliminarTodasHortas();
    };


};

// Função para salvar e carregar as hortas
function salvarHorta(horta) {
    var hortas = JSON.parse(localStorage.getItem("hortas")) || [];
    hortas.push(horta);
    localStorage.setItem("hortas", JSON.stringify(hortas));
}

function carregarHortas() {
    var varanda = document.getElementById("varanda");
    var hortas = JSON.parse(localStorage.getItem("hortas")) || [];
    varanda.innerHTML = ''; // Limpa a varanda antes de adicionar as hortas
    hortas.forEach(horta => {
        adicionarHortaNoDOM(horta); // Adiciona hortas ao DOM
    });
    nhorta = hortas.length; // Atualiza o contador
}

function adicionarHorta()   {
    var novaHorta = {
        id: `horta${nhorta}`,
        source: sourcehorta,
        tamanho: tamanhohorta,

    };
    salvarHorta(novaHorta); // Salva a horta no localStorage
    adicionarHortaNoDOM(novaHorta); // Adiciona no DOM
    nhorta++; // Incrementa o contador de hortas
    fecharoverlaysim(); // Fecha o overlay
}

function adicionarHortaNoDOM(horta) {
    var varanda = document.getElementById("varanda");
    var hortaElement = document.createElement("div");
    hortaElement.innerHTML = `<img id="${horta.id}" src="${horta.source}">`;
    varanda.appendChild(hortaElement);

    // Define o tamanho e a posição da horta
    var hortaImg = document.getElementById(horta.id);
    hortaImg.style.width = horta.tamanho;
    hortaImg.style.position = "absolute";
    hortaImg.style.left = horta.x;
    hortaImg.style.top = horta.y;



}

// Funções para alterar o tamanho da horta
function ftamanhohorta(valortamanho) {
    if (valortamanho === 1) {
        document.getElementById("preview-image").style.width = "50px";
        tamanhohorta = "50px";
    } else if (valortamanho === 2) {
        document.getElementById("preview-image").style.width = "100px";
        tamanhohorta = "100px";
    } else if (valortamanho === 3) {
        document.getElementById("preview-image").style.width = "150px";
        tamanhohorta = "150px";
    }
}

function fhidroponia() {
    document.getElementById("preview-image").src = "../img/hidroponia.jpg";
    sourcehorta = "../img/hidroponia.jpg";
}

function fcanteiro() {
    document.getElementById("preview-image").src = "../img/canteiro.jpg";
    sourcehorta = "../img/canteiro.jpg";
}

function fvaso() {
    document.getElementById("preview-image").src = "../img/vaso.jpg";
    sourcehorta = "../img/vaso.jpg";
}

function fjardimvert() {
    document.getElementById("preview-image").src = "../img/jardimvert.png";
    sourcehorta = "../img/jardimvert.png";
}

function botaoselecionado(button) {
    var buttons = document.querySelectorAll('.horta-btn');
    buttons.forEach(function(btn) {
        btn.style.backgroundColor = "#ddd";
        btn.style.color = "black";
    });
    button.style.backgroundColor = "#666";
    button.style.color = "white";
}

function fecharoverlaysim() {
    document.getElementById("overlaysimulador").style.display = "none";
}

function abriroverlaysim() {
    document.getElementById("overlaysimulador").style.display = "flex";
}

function eliminarUltimaHorta() {
    var hortas = JSON.parse(localStorage.getItem("hortas")) || [];
    if (hortas.length > 0) {
        hortas.pop();
        localStorage.setItem("hortas", JSON.stringify(hortas));
        carregarHortas();
    } else {
        alert("Não há hortas para eliminar!");
    }
}

function eliminarTodasHortas() {
    if (confirm("Tem a certeza de que deseja eliminar todas as hortas?")) {
        localStorage.removeItem("hortas");
        carregarHortas();
    }
}

function redimensionarVaranda() {

    var respostasFormulario = JSON.parse(localStorage.getItem("respostasFormulario")) || {};

    var largura = parseInt(respostasFormulario.largura_varanda) || 150; // Valor padrão
    var comprimento = parseInt(respostasFormulario.comprimento_varanda) || 600; // Valor padrão

    larguravisivel = largura * 1.5
    comprimentovisivel = comprimento * 1.5

    var varanda = document.getElementById("varanda");
    varanda.style.width = comprimentovisivel + "px";
    varanda.style.height = larguravisivel + "px";
}

function rodarhorta(key) {
    if (key === "r") {
        // Obtém as hortas do localStorage
        var hortas = JSON.parse(localStorage.getItem("hortas")) || [];
        if (hortas.length === 0) return; // Sai se não houver hortas

        // Identifica a última horta adicionada
        var ultimaHorta = hortas[hortas.length - 1];
        var hortaElement = document.getElementById(ultimaHorta.id);

        // Atualiza a rotação absoluta
        rotacao = (rotacao + 90) % 180; // Incrementa 90 graus e reseta ao atingir 360
        hortaElement.style.transform = `rotate(${rotacao}deg)`; // Aplica a rotação absoluta



        // Salva a nova rotação no localStorage
        ultimaHorta.rotacao = rotacao; // Atualiza o objeto com a nova rotação
        hortas[hortas.length - 1] = ultimaHorta; // Atualiza no array
        localStorage.setItem("hortas", JSON.stringify(hortas));
    }
}


function moverhorta(key) {
    var hortas = JSON.parse(localStorage.getItem("hortas")) || [];
    if (hortas.length === 0) {
        alert("Não há hortas para mover!");
        return;
    }

    // Seleciona a última horta adicionada
    var ultimaHorta = hortas[hortas.length - 1];
    var hortaImg = document.getElementById(ultimaHorta.id);

    // Caso a posição ainda não tenha sido definida, inicializa
    if (!ultimaHorta.x) ultimaHorta.x = "0px";
    if (!ultimaHorta.y) ultimaHorta.y = "0px";

    // Converte posições para números inteiros
    let posX = parseInt(ultimaHorta.x);
    let posY = parseInt(ultimaHorta.y);

    // Obter o tamanho e posição do contêiner
    var container = document.getElementById("varanda");
    var containerWidth = container.offsetWidth;
    var containerHeight = container.offsetHeight;
    var imgWidth = hortaImg.offsetWidth;
    var imgHeight = hortaImg.offsetHeight;

    // Atualiza a posição com base na tecla pressionada



    switch (key) {
        case "ArrowUp":
            posY -= 10; // Move para cima, sem ultrapassar o topo
            break;
        case "ArrowDown":
            posY += 10; // Move para baixo, sem ultrapassar o fundo
            break;
        case "ArrowLeft":
            posX -= 10; // Move para a esquerda, sem ultrapassar a borda esquerda
            break;
        case "ArrowRight":
            posX += 10; // Move para a direita, sem ultrapassar a borda direita
            break;
        case "w":
            posY -= 10; // Move para cima, sem ultrapassar o topo
            break;
        case "s":
            posY += 10; // Move para baixo, sem ultrapassar o fundo
            break;
        case "a":
            posX -= 10; // Move para a esquerda, sem ultrapassar a borda esquerda
            break;
        case "d":
            posX += 10; // Move para a direita, sem ultrapassar a borda direita
            break;
        default:
            return; // Ignora teclas não mapeadas
    }










    // Atualiza as posições na horta e no DOM
    ultimaHorta.x = posX + "px";
    ultimaHorta.y = posY + "px";
    hortaImg.style.left = ultimaHorta.x;
    hortaImg.style.top = ultimaHorta.y;

    // Salva a posição atualizada no localStorage
    hortas[hortas.length - 1] = ultimaHorta;
    localStorage.setItem("hortas", JSON.stringify(hortas));
}

function carregarRotacoes() {
    var hortas = JSON.parse(localStorage.getItem("hortas")) || [];
    hortas.forEach(horta => {
        var hortaElement = document.getElementById(horta.id);
        if (horta.rotacao) {
            hortaElement.style.transform = `rotate(${horta.rotacao}deg)`; // Aplica a rotação salva
        }
    });
}
