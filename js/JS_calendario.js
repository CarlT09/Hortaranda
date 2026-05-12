

window.onload = function () {
    // Detecta a estação com base no mês atual e salva no localStorage
    function detectarEstacao() {
        var currentDate = new Date();
        var currentMonth = currentDate.getMonth() + 1;
        localStorage.setItem("currentMonth", currentMonth);
        console.log("estás no mês " + currentMonth)


        var estacao;

        if (currentMonth === 1 || currentMonth === 2 || currentMonth === 3) {
            estacao = "inverno"; // Janeiro, Fevereiro, Março
            console.log("e na estação " + estacao)
            document.getElementById("corpo").style.backgroundColor = "#C7FFB9"
        } else if (currentMonth === 4 || currentMonth === 5 || currentMonth === 6) {
            estacao = "primavera"; // Abril, Maio, Junho
            console.log("e na estação " + estacao)
            document.getElementById("corpo").style.backgroundColor = "#C7FFB9"
        } else if (currentMonth === 7 || currentMonth === 8 || currentMonth === 9) {
            estacao = "verao"; // Julho, Agosto, Setembro
            console.log("e na estação " + estacao)
            document.getElementById("corpo").style.backgroundColor = "#C7FFB9"
        } else if (currentMonth === 10 || currentMonth === 11 || currentMonth === 12) {
            estacao = "outono"; // Outubro, Novembro, Dezembro
            console.log("e na estação " + estacao)
            document.getElementById("corpo").style.backgroundColor = "#C7FFB9"
        }

        localStorage.setItem("estacao_do_ano", estacao);
        return estacao;

    }



    var estacaoAtual = detectarEstacao();
    mudarestacao(estacaoAtual);

    document.getElementById("butaoprimavera").onclick = function () {
        mudarestacao("primavera");
        document.getElementById("corpo").style.backgroundImage = "url('../img/primavera_fundo_calendario.png')";
        console.log("clicas-te na primavera");
    };

    document.getElementById("butaoverao").onclick = function () {
        mudarestacao("verao");
        document.getElementById("corpo").style.backgroundImage = "url('../img/verao_fundo_calendario.png')";

        console.log("clicas-te no verão");

    };

    document.getElementById("butaooutono").onclick = function () {
        mudarestacao("outono");
        document.getElementById("corpo").style.backgroundImage = "url('../img/outono_fundo_calendario.png')"

        console.log("clicas-te no outono");
    };

    document.getElementById("butaoinverno").onclick = function () {
        mudarestacao("inverno");
        document.getElementById("corpo").style.backgroundImage = "url('../img/inverno_fundo_calendario.png')";
        console.log("clicas-te no inverno");
    };

    //  mudar a estação
    function mudarestacao(estacao) {
        switch (estacao) {
            case "primavera":
                document.getElementById("butaoprimavera2").src = "../img/primavera_cor.png";
                document.getElementById("butaoverao2").src = "../img/verao_cinza.png";
                document.getElementById("butaooutono2").src = "../img/outono_cinza.png";
                document.getElementById("butaoinverno2").src = "../img/inverno_cinza.png";

                document.getElementById("pagina_primavera").style.display = "block";
                document.getElementById("pagina_verao").style.display = "none";
                document.getElementById("pagina_outono").style.display = "none";
                document.getElementById("pagina_inverno").style.display = "none";

                document.getElementById("corpo").style.backgroundColor = "#C7FFB9";
                document.getElementById("corpo").style.backgroundImage = "url('../img/primavera_fundo_calendario.png')";
                break;

            case "verao":
                document.getElementById("butaoprimavera2").src = "../img/primavera_cinza.png";
                document.getElementById("butaoverao2").src = "../img/verao_cor.png";
                document.getElementById("butaooutono2").src = "../img/outono_cinza.png";
                document.getElementById("butaoinverno2").src = "../img/inverno_cinza.png";


                document.getElementById("pagina_primavera").style.display = "none";
                document.getElementById("pagina_verao").style.display = "block";
                document.getElementById("pagina_outono").style.display = "none";
                document.getElementById("pagina_inverno").style.display = "none";

                document.getElementById("corpo").style.backgroundColor = "#FFEFC1";
                document.getElementById("corpo").style.backgroundImage = "../img/verao_fundo_calendario.png";

                break;

            case "outono":
                document.getElementById("butaoprimavera2").src = "../img/primavera_cinza.png";
                document.getElementById("butaoverao2").src = "../img/verao_cinza.png";
                document.getElementById("butaooutono2").src = "../img/outono_cor.png";
                document.getElementById("butaoinverno2").src = "../img/inverno_cinza.png";

                document.getElementById("pagina_primavera").style.display = "none";
                document.getElementById("pagina_verao").style.display = "none";
                document.getElementById("pagina_outono").style.display = "block";
                document.getElementById("pagina_inverno").style.display = "none";

                document.getElementById("corpo").style.backgroundColor = "#FFD1B9";
                document.getElementById("corpo").style.backgroundImage = "url('../img/outono_fundo_calendario.png')"
                break;

            case "inverno":
                document.getElementById("butaoprimavera2").src = "../img/primavera_cinza.png";
                document.getElementById("butaoverao2").src = "../img/verao_cinza.png";
                document.getElementById("butaooutono2").src = "../img/outono_cinza.png";
                document.getElementById("butaoinverno2").src = "../img/inverno_cor.png";

                document.getElementById("pagina_primavera").style.display = "none";
                document.getElementById("pagina_verao").style.display = "none";
                document.getElementById("pagina_outono").style.display = "none";
                document.getElementById("pagina_inverno").style.display = "block";

                document.getElementById("corpo").style.backgroundColor = "#C0FFFF";
                document.getElementById("corpo").style.backgroundImage = "url('../img/inverno_fundo_calendario.png')";

                break;
        }
    }

    document.querySelectorAll('.card-botao').forEach(function (button) {
        button.addEventListener('click', function () {
            window.location.href = 'receitas.html';
        });
    });
};





