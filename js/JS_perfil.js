


var respostasCorretas = parseInt(window.localStorage.getItem("numeroRespostasCorretas"))




window.onload = function () {

    renderCards();

    loadHortas()

    mudaremoji(respostasCorretas);


}

function mudaremoji (n) {

    var valorFinal = (n / 6) * 100;

    var progressBar = document.getElementById("perfil-progress");
    var percentagem = document.getElementById("percentagem");

    progressBar.value = 0;
    percentagem.textContent = "0%";

    setTimeout(function() {
        var progressValue = 0;

        var interval = setInterval(function() {
            if (progressValue < valorFinal) {
                progressValue += 1;
                progressBar.value = progressValue;
                percentagem.textContent = progressValue + "%";
            } else {
                clearInterval(interval);
            }
        }, 5);
    }, 100);
    var valorProgresso = 0;

    switch (n) {
        case 0:
        case 1:
            valorProgresso = 0;
            break;
        case 2:
            valorProgresso = 20;
            break;
        case 3:
            valorProgresso = 40;
            break;
        case 4:
            valorProgresso = 60;
            break;
        case 5:
            valorProgresso = 80;
            break;
        case 6:
            valorProgresso = 100;
            break;
        default:
            valorProgresso = 0;
    }

    document.getElementById("perfil-progress").value = valorProgresso;
}

function loadHortas() {
    var hortas = JSON.parse(localStorage.getItem("hortas")) || [];
    return hortas;
}

function saveHortas(hortas) {
    localStorage.setItem("hortas", JSON.stringify(hortas));
}
function renderCards() {
    var container = document.getElementById("areadecards");
    container.innerHTML = "";
    var hortas = loadHortas();

    var storedData = JSON.parse(localStorage.getItem("hortasalimentos")) || {};

    if (hortas.length === 0) {
        container.innerHTML = "<p class='text-center'><a id='linkperfilprasimulador' href='simulador.html'>Nenhuma horta encontrada.</a></p>";
        return;
    }

    hortas.forEach(horta => {
        var col = document.createElement("div");
        col.classList.add("col-4", "mb-4");

        var card = document.createElement("div");
        card.classList.add("card", "h-100", "shadow-sm", "text-center", "p-4", "d-flex", "flex-column");
        card.style.minHeight = "350px";
        card.style.width = "100%";

        var imgContainer = document.createElement("div");
        imgContainer.style.height = "120px";
        imgContainer.style.display = "flex";
        imgContainer.style.justifyContent = "center";
        imgContainer.style.alignItems = "center";
        imgContainer.classList.add("img-container");

        var img = document.createElement("img");
        img.src = horta.source;
        img.alt = horta.id;
        img.style.objectFit = "contain";
        img.style.maxHeight = "100%";
        img.style.maxWidth = "100%";

        imgContainer.appendChild(img);

        var cardBody = document.createElement("div");
        cardBody.classList.add("card-body", "d-flex", "flex-column");

        var title = document.createElement("h5");
        title.classList.add("card-title", "mb-3");

        var tamanhoTexto = '';

        if (horta.tamanho === '50px') {
            tamanhoTexto = 'pequeno';
        } else if (horta.tamanho === '100px') {
            tamanhoTexto = 'médio';
        } else if (horta.tamanho === '150px') {
            tamanhoTexto = 'grande';
        }

        if (img.src.includes("vaso.jpg")) {
            title.textContent = `Vaso ${tamanhoTexto}`;
        } else if (img.src.includes("jardimvert.png")) {
            title.textContent = `Jardim Vertical ${tamanhoTexto}`;
        } else if (img.src.includes("canteiro.jpg")) {
            title.textContent = `Canteiro ${tamanhoTexto}`;
        } else if (img.src.includes("hidroponia.jpg")) {
            title.textContent = `Hidroponia ${tamanhoTexto}`;
        } else {
            title.textContent = `Horta ${tamanhoTexto}`;
        }

        var inputContainer = document.createElement("div");
        inputContainer.classList.add("mt-3");

        var inputLabel = document.createElement("label");
        inputLabel.textContent = "Tipo de alimentos plantados:";
        inputLabel.classList.add("form-label","text-black");

        var input = document.createElement("input");
        input.type = "text";
        input.placeholder = "Digite os alimentos plantados";
        input.classList.add("form-control");

        var foodListContainer = document.createElement("ul");
        foodListContainer.classList.add("list-unstyled", "mt-3");

        var storedFoods = storedData[horta.id] || [];
        storedFoods.forEach(food => {
            var foodItem = document.createElement("li");
            foodItem.textContent = food;

            foodItem.addEventListener("click", function() {
                removeFoodFromStorage(horta.id, foodItem.textContent);
                foodItem.remove();
            });

            foodListContainer.appendChild(foodItem);
        });

        function addFoodToList(food) {
            var foodItem = document.createElement("li");
            foodItem.textContent = food;

            foodItem.addEventListener("click", function() {
                removeFoodFromStorage(horta.id, foodItem.textContent);
                foodItem.remove();
            });

            foodListContainer.appendChild(foodItem);

            if (!storedData[horta.id]) {
                storedData[horta.id] = [];
            }
            storedData[horta.id].push(food);
            localStorage.setItem("hortasalimentos", JSON.stringify(storedData));
        }

        function removeFoodFromStorage(hortaId, food) {
            var foods = storedData[hortaId] || [];
            foods = foods.filter(item => item !== food);
            storedData[hortaId] = foods;
            localStorage.setItem("hortasalimentos", JSON.stringify(storedData));
        }

        input.addEventListener("keydown", function(event) {
            if (event.key === "Enter" && input.value.trim() !== "") {
                addFoodToList(input.value);
                input.value = "";
            }
        });

        var addButton = document.createElement("button");
        addButton.textContent = "Adicionar alimento";
        addButton.classList.add("btn", "btn-success", "mt-2");

        addButton.addEventListener("click", function() {
            if (input.value.trim() !== "") {
                addFoodToList(input.value);
                input.value = "";
            }
        });

        inputContainer.appendChild(inputLabel);
        inputContainer.appendChild(input);
        inputContainer.appendChild(addButton);
        inputContainer.appendChild(foodListContainer);

        cardBody.appendChild(title);
        cardBody.appendChild(inputContainer);
        card.appendChild(imgContainer);
        card.appendChild(cardBody);
        col.appendChild(card);

        container.appendChild(col);
    });
}





