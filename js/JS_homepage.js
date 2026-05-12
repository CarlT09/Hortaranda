
var respostasCorretas = {
    compostagem: "Sim",
    agua: "Sim",
    horticolas: "Produção Local",
    fertilizantes: "Não",
    sementes: "Sim",
    planejamento: "Sim",
};


window.onload = function () {
    document.getElementById("butaoform").onclick = function () {
        abrirform();
    };

    document.getElementById("close-btn").onclick = function () {
        fecharform();
    };
    
    document.getElementById("submissao_formulario").onclick = function () {
        window.location.href = 'perfil.html';
    }
};

function abrirform() {
    document.getElementById("formulario").style.display = "block";
    document.body.classList.add("no-scroll");
    document.getElementById("background_escuro").style.display = "block";
}

function fecharform() {
    document.getElementById("formulario").style.display = "none";
    document.body.classList.remove("no-scroll");
    document.getElementById("background_escuro").style.display = "none";
}

var formulario = document.querySelector("#formulario");

formulario.addEventListener("submit", function (event) {
    event.preventDefault();

    var respostas = {};
    var numeroRespostasCorretas = 0;

    var inputs = formulario.querySelectorAll("input");

    inputs.forEach((input) => {
        if (input.type === "radio" && input.checked) {
            respostas[input.name] = input.value;

            if (respostasCorretas[input.name] === input.value) {
                numeroRespostasCorretas++;
            }
        } else if (input.type === "number") {
            respostas[input.id] = input.value;
        }
    });


    localStorage.setItem("numeroRespostasCorretas", numeroRespostasCorretas);
    localStorage.setItem("respostasFormulario", JSON.stringify(respostas));



    fecharform();
});


window.addEventListener("DOMContentLoaded", () => {
    var respostasSalvas = JSON.parse(localStorage.getItem("respostasFormulario"));

    if (respostasSalvas) {
        for (var [key, value] of Object.entries(respostasSalvas)) {

            formulario.querySelectorAll(`[name="${key}"]`).forEach((input) => {
                if (input.type === "radio" && input.value === value) {
                    input.checked = true;
                } else if (input.type === "number") {
                    input.value = value;
                }
            });
        }


        var numeroRespostasCorretas = localStorage.getItem("numeroRespostasCorretas");
        if (numeroRespostasCorretas) {
            console.log(`Você acertou ${numeroRespostasCorretas} respostas na última vez!`);
        }
    }
});

