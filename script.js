// lista com todos os abastecimentos registrados
const abastecimentos = [];

// elementos da página
const formulario = document.getElementById("formulario");
const campoLitros = document.getElementById("litros");
const campoPreco = document.getElementById("preco");
const visorTotal = document.getElementById("visor-total");
const erro = document.getElementById("erro");
const lista = document.getElementById("lista");

// transforma o texto digitado em número (aceita vírgula ou ponto)
function lerNumero(texto) {
    if (texto.trim() === "") {
        return NaN;
    }
    const numero = Number(texto.replace(",", "."));
    return Number.isFinite(numero) ? numero : NaN;
}

function emReais(valor) {
    return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function comDuasCasas(valor) {
    return valor.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

// atualiza o visor da bomba enquanto a pessoa digita
function atualizarVisor() {
    const litros = lerNumero(campoLitros.value);
    const preco = lerNumero(campoPreco.value);

    if (litros > 0 && preco > 0) {
        visorTotal.textContent = emReais(litros * preco);
    } else {
        visorTotal.textContent = emReais(0);
    }
}

// cria uma célula de tabela com um texto
function criarCelula(texto) {
    const celula = document.createElement("td");
    celula.textContent = texto;
    return celula;
}

// recalcula tudo e redesenha a tabela
function atualizarTela() {
    let faturamento = 0;
    let totalLitros = 0;
    let maior = 0;
    const contagem = { "Álcool": 0, "Gasolina": 0, "Diesel": 0 };

    lista.textContent = "";

    for (let i = 0; i < abastecimentos.length; i++) {
        const item = abastecimentos[i];
        const total = item.litros * item.preco;

        faturamento += total;
        totalLitros += item.litros;
        contagem[item.combustivel]++;

        if (total > maior) {
            maior = total;
        }

        const linha = document.createElement("tr");
        linha.appendChild(criarCelula(item.combustivel));
        linha.appendChild(criarCelula(comDuasCasas(item.litros)));
        linha.appendChild(criarCelula(emReais(item.preco)));
        linha.appendChild(criarCelula(emReais(total)));

        const botao = document.createElement("button");
        botao.type = "button";
        botao.className = "remover";
        botao.textContent = "Remover";
        botao.addEventListener("click", function () {
            abastecimentos.splice(i, 1);
            atualizarTela();
        });

        const celulaBotao = document.createElement("td");
        celulaBotao.appendChild(botao);
        linha.appendChild(celulaBotao);

        lista.appendChild(linha);
    }

    const quantidade = abastecimentos.length;
    const media = quantidade > 0 ? faturamento / quantidade : 0;

    document.getElementById("faturamento").textContent = emReais(faturamento);
    document.getElementById("total-litros").textContent = comDuasCasas(totalLitros);
    document.getElementById("media").textContent = emReais(media);
    document.getElementById("maior").textContent = emReais(maior);
    document.getElementById("mais-usado").textContent = maisUsado(contagem);
    document.getElementById("vazio").hidden = quantidade > 0;
}

// descobre o combustível com mais vendas
function maisUsado(contagem) {
    const a = contagem["Álcool"];
    const g = contagem["Gasolina"];
    const d = contagem["Diesel"];

    if (a === 0 && g === 0 && d === 0) {
        return "Sem vendas";
    } else if (a > g && a > d) {
        return "Álcool";
    } else if (g > a && g > d) {
        return "Gasolina";
    } else if (d > a && d > g) {
        return "Diesel";
    }
    return "Empate";
}

formulario.addEventListener("submit", function (evento) {
    evento.preventDefault(); // não recarrega a página

    const combustivel = document.querySelector("input[name='combustivel']:checked").value;
    const litros = lerNumero(campoLitros.value);
    const preco = lerNumero(campoPreco.value);

    if (!(litros > 0) || !(preco > 0)) {
        erro.textContent = "Preencha litros e preço com números maiores que zero.";
        return;
    }

    erro.textContent = "";
    abastecimentos.push({ combustivel: combustivel, litros: litros, preco: preco });

    campoLitros.value = "";
    campoLitros.focus();
    atualizarVisor();
    atualizarTela();
});

campoLitros.addEventListener("input", atualizarVisor);
campoPreco.addEventListener("input", atualizarVisor);

atualizarTela();
