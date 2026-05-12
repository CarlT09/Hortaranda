var nhorta = 0;
var sourcehorta = "";
var tamanhohorta = "50px";
var rotacao = 0;




window.onload = function() {
    redimensionarVaranda();
    console.log(localStorage.getItem("hortasalimentos"));
    carregarHortas();

    carregarRotacoes();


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


    document.getElementById("slidersim").oninput = function() {
        var slidervalue = parseInt(document.getElementById("slidersim").value);
        ftamanhohorta(slidervalue);
    };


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


    document.getElementById("butaoeliminarultima").onclick = function() {
        eliminarUltimaHorta();

    };
    document.getElementById("butaoeliminartodas").onclick = function() {
        eliminarTodasHortas();
    };





};


function salvarHorta(horta) {
    var hortas = JSON.parse(localStorage.getItem("hortas")) || [];
    hortas.push(horta);
    localStorage.setItem("hortas", JSON.stringify(hortas));
}

function carregarHortas() {
    var varanda = document.getElementById("varanda");
    var hortas = JSON.parse(localStorage.getItem("hortas")) || [];

    varanda.innerHTML = '';
    hortas.forEach(horta => {
        adicionarHortaNoDOM(horta);
    });
    nhorta = hortas.length;

}

function adicionarHorta()   {
    var novaHorta = {
        id: `horta${nhorta}`,
        source: sourcehorta,
        tamanho: tamanhohorta,

    };
    salvarHorta(novaHorta);
    adicionarHortaNoDOM(novaHorta);
    nhorta++;
    fecharoverlaysim();
}

function adicionarHortaNoDOM(horta) {
    var varanda = document.getElementById("varanda");
    var hortaElement = document.createElement("div");
    hortaElement.innerHTML = `<img id="${horta.id}" src="${horta.source}" alt="imagem nao carregada">`;
    varanda.appendChild(hortaElement);


    var hortaImg = document.getElementById(horta.id);
    hortaImg.style.width = horta.tamanho;
    hortaImg.style.position = "absolute";
    hortaImg.style.left = horta.x;
    hortaImg.style.top = horta.y;



}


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

    if (Array.isArray(hortas) && hortas.length > 0) {
        // Remove a última horta
        var ultimaHorta = hortas.pop();

        // Remover os alimentos associados a essa horta
        var storedData = JSON.parse(localStorage.getItem("hortasalimentos")) || {};
        delete storedData[ultimaHorta.id];  // Remove a entrada da última horta

        // Atualizar localStorage
        localStorage.setItem("hortasalimentos", JSON.stringify(storedData));
        localStorage.setItem("hortas", JSON.stringify(hortas));

        // Recarregar as hortas e rotações
        carregarHortas();
        carregarRotacoes();
    } else {
        alert("Não há hortas para eliminar!");
    }
}


function eliminarTodasHortas() {
    if (confirm("Tem a certeza de que deseja eliminar todas as hortas?")) {
        localStorage.removeItem("hortas");
        localStorage.removeItem("hortasalimentos")


        carregarHortas();

    }
}

function redimensionarVaranda() {

    var respostasFormulario = JSON.parse(localStorage.getItem("respostasFormulario")) || {};

    var largura = parseInt(respostasFormulario.largura_varanda) || 150;
    var comprimento = parseInt(respostasFormulario.comprimento_varanda) || 600;

    larguravisivel = largura * 1.5
    comprimentovisivel = comprimento * 1.5

    var varanda = document.getElementById("varanda");
    varanda.style.width = comprimentovisivel + "px";
    varanda.style.height = larguravisivel + "px";
}

function rodarhorta(key) {
    if (key === "r") {

        var hortas = JSON.parse(localStorage.getItem("hortas")) || [];
        if (hortas.length === 0) return;


        var ultimaHorta = hortas[hortas.length - 1];
        var hortaElement = document.getElementById(ultimaHorta.id);


        rotacao = (rotacao + 90) % 180;
        hortaElement.style.transform = `rotate(${rotacao}deg)`;




        ultimaHorta.rotacao = rotacao;
        hortas[hortas.length - 1] = ultimaHorta;
        localStorage.setItem("hortas", JSON.stringify(hortas));
    }
}


function moverhorta(key) {
    var hortas = JSON.parse(localStorage.getItem("hortas")) || [];
    if (hortas.length === 0) {
        alert("Não há hortas para mover!");
        return;
    }


    var ultimaHorta = hortas[hortas.length - 1];
    var hortaImg = document.getElementById(ultimaHorta.id);


    if (!ultimaHorta.x) ultimaHorta.x = "0px";
    if (!ultimaHorta.y) ultimaHorta.y = "0px";


    var posX = parseInt(ultimaHorta.x);
    var posY = parseInt(ultimaHorta.y);







    switch (key) {
        case "ArrowUp":
            posY -= 10;
            break;
        case "ArrowDown":
            posY += 10;
            break;
        case "ArrowLeft":
            posX -= 10;
            break;
        case "ArrowRight":
            posX += 10;
            break;
        case "w":
            posY -= 10;
            break;
        case "s":
            posY += 10;
            break;
        case "a":
            posX -= 10;
            break;
        case "d":
            posX += 10;
            break;
        default:
            return;
    }


    ultimaHorta.x = posX + "px";
    ultimaHorta.y = posY + "px";
    hortaImg.style.left = ultimaHorta.x;
    hortaImg.style.top = ultimaHorta.y;


    hortas[hortas.length - 1] = ultimaHorta;
    localStorage.setItem("hortas", JSON.stringify(hortas));
}

function carregarRotacoes() {
    var hortas = JSON.parse(localStorage.getItem("hortas")) || [];
    hortas.forEach(horta => {
        var hortaElement = document.getElementById(horta.id);
        if (horta.rotacao) {
            hortaElement.style.transform = `rotate(${horta.rotacao}deg)`;
        }
    });
}

