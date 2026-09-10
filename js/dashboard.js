
// ==========================================
// LUMINA - DASHBOARD DEMONSTRATIVO
// Dados fictícios para apresentação/mockup
// ==========================================


// ------------------------------------------
// DADOS FINANCEIROS
// ------------------------------------------

const dadosFinanceiros = {
    saldoTotal: 4780.50,
    receitas: 7250.00,
    gastos: 2469.50,
    economia: 1180.50
};


// ------------------------------------------
// FORMATADOR DE MOEDA
// ------------------------------------------

function formatarMoeda(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}


// ------------------------------------------
// PREENCHER CARDS
// ------------------------------------------

document.getElementById("saldoTotal").textContent =
    formatarMoeda(dadosFinanceiros.saldoTotal);

document.getElementById("totalReceitas").textContent =
    formatarMoeda(dadosFinanceiros.receitas);

document.getElementById("totalGastos").textContent =
    formatarMoeda(dadosFinanceiros.gastos);

document.getElementById("economiaMes").textContent =
    formatarMoeda(dadosFinanceiros.economia);


// Informações abaixo dos valores

document.getElementById("saldoInfo").textContent =
    "Saldo disponível atualmente";

document.getElementById("receitasInfo").textContent =
    "+12,4% em relação ao mês anterior";

document.getElementById("gastosInfo").textContent =
    "-8,2% em relação ao mês anterior";

document.getElementById("economiaInfo").textContent =
    "16,3% da sua receita foi economizada";


// ------------------------------------------
// GRÁFICO - EVOLUÇÃO FINANCEIRA
// ------------------------------------------

const mainChart = document.getElementById("mainChart");

new Chart(mainChart, {
    type: "line",

    data: {
        labels: [
            "Abr",
            "Mai",
            "Jun",
            "Jul",
            "Ago",
            "Set"
        ],

        datasets: [
            {
                label: "Receitas",

                data: [
                    5800,
                    6200,
                    6750,
                    6900,
                    7250,
                    7250
                ],

                borderWidth: 3,

                tension: 0.4,

                fill: false,

                pointRadius: 4,

                pointHoverRadius: 6
            },

            {
                label: "Gastos",

                data: [
                    3420,
                    3150,
                    2980,
                    2750,
                    2469.50,
                    2469.50
                ],

                borderWidth: 3,

                tension: 0.4,

                fill: false,

                pointRadius: 4,

                pointHoverRadius: 6
            }
        ]
    },

    options: {
        responsive: true,

        maintainAspectRatio: false,

        plugins: {
            legend: {
                display: false
            },

            tooltip: {
                callbacks: {
                    label: function(context) {
                        return context.dataset.label + ": " +
                            formatarMoeda(context.raw);
                    }
                }
            }
        },

        scales: {
            y: {
                beginAtZero: true,

                ticks: {
                    callback: function(value) {
                        return "R$ " + value.toLocaleString("pt-BR");
                    }
                }
            }
        }
    }
});


// ------------------------------------------
// GRÁFICO - GASTOS POR CATEGORIA
// ------------------------------------------

const categorias = [
    "Mercado",
    "Moradia",
    "Transporte",
    "Alimentação",
    "Lazer",
    "Saúde",
    "Outros"
];

const valoresCategorias = [
    780,
    650,
    320,
    285,
    210,
    144.50,
    80
];

const categoryChart = document.getElementById("categoryChart");

new Chart(categoryChart, {
    type: "doughnut",

    data: {
        labels: categorias,

        datasets: [
            {
                data: valoresCategorias,

                borderWidth: 0
            }
        ]
    },

    options: {
        responsive: true,

        maintainAspectRatio: false,

        cutout: "68%",

        plugins: {
            legend: {
                display: false
            },

            tooltip: {
                callbacks: {
                    label: function(context) {

                        const valor = context.raw;

                        return context.label + ": " +
                            formatarMoeda(valor);
                    }
                }
            }
        }
    }
});


// ------------------------------------------
// LEGENDA DAS CATEGORIAS
// ------------------------------------------

const categoryLegend =
    document.getElementById("categoryLegend");

categorias.forEach((categoria, index) => {

    const li = document.createElement("li");

    li.innerHTML = `
        <span class="category-name">
            <span class="category-dot"></span>
            ${categoria}
        </span>

        <strong>
            ${formatarMoeda(valoresCategorias[index])}
        </strong>
    `;

    categoryLegend.appendChild(li);
});


// ------------------------------------------
// ÚLTIMAS TRANSAÇÕES
// ------------------------------------------

const transacoes = [

    {
        tipo: "gasto",
        nome: "Supermercado Carrefour",
        categoria: "Mercado",
        data: "08/09/2026",
        valor: 342.80,
        status: "Pago"
    },

    {
        tipo: "receita",
        nome: "Salário",
        categoria: "Receita",
        data: "05/09/2026",
        valor: 5200.00,
        status: "Recebido"
    },

    {
        tipo: "gasto",
        nome: "Netflix",
        categoria: "Lazer",
        data: "04/09/2026",
        valor: 39.90,
        status: "Pago"
    },

    {
        tipo: "gasto",
        nome: "Posto Ipiranga",
        categoria: "Transporte",
        data: "03/09/2026",
        valor: 180.00,
        status: "Pago"
    },

    {
        tipo: "gasto",
        nome: "Restaurante",
        categoria: "Alimentação",
        data: "02/09/2026",
        valor: 86.50,
        status: "Pago"
    }

];


// ------------------------------------------
// RENDERIZAR TRANSAÇÕES
// ------------------------------------------

const transactionsBody =
    document.getElementById("transactionsBody");

transacoes.forEach(transacao => {

    const tr = document.createElement("tr");

    const valorFormatado =
        formatarMoeda(transacao.valor);

    const valorFinal =
        transacao.tipo === "receita"
            ? "+ " + valorFormatado
            : "- " + valorFormatado;

    const classeValor =
        transacao.tipo === "receita"
            ? "income"
            : "expense";

    const icone =
        transacao.tipo === "receita"
            ? "fa-arrow-up"
            : "fa-arrow-down";

    tr.innerHTML = `

        <td>
            <div class="transaction-icon ${classeValor}">
                <i class="fa-solid ${icone}"></i>
            </div>
        </td>

        <td>
            <strong>${transacao.nome}</strong>
        </td>

        <td>
            ${transacao.categoria}
        </td>

        <td>
            ${transacao.data}
        </td>

        <td class="${classeValor}">
            ${valorFinal}
        </td>

        <td>
            <span class="status status-${transacao.tipo}">
                ${transacao.status}
            </span>
        </td>

    `;

    transactionsBody.appendChild(tr);
});


// ------------------------------------------
// META FINANCEIRA
// ------------------------------------------

const metaAtual = 850;

const metaTotal = 1200;

const porcentagem =
    Math.round((metaAtual / metaTotal) * 100);


// Barra de progresso

const goalProgressBar =
    document.getElementById("goalProgressBar");

goalProgressBar.style.width =
    porcentagem + "%";


// Valores da meta

document.querySelector(".goal-values").innerHTML = `

    <span>
        <strong>${formatarMoeda(metaAtual)}</strong>
        de ${formatarMoeda(metaTotal)}
    </span>

    <span class="goal-percent">
        ${porcentagem}%
    </span>

`;


// Texto da meta

document.querySelector(".goal-hint").textContent =
    `Faltam ${formatarMoeda(metaTotal - metaAtual)} para bater sua meta deste mês. Continue assim!`;


// ------------------------------------------
// MENU MOBILE
// ------------------------------------------

const hamburger =
    document.getElementById("hamburger");

const sidebar =
    document.getElementById("sidebar");

const sidebarOverlay =
    document.getElementById("sidebarOverlay");


if (hamburger) {

    hamburger.addEventListener("click", () => {

        sidebar.classList.toggle("open");

        sidebarOverlay.classList.toggle("active");

    });

}


if (sidebarOverlay) {

    sidebarOverlay.addEventListener("click", () => {

        sidebar.classList.remove("open");

        sidebarOverlay.classList.remove("active");

    });

}


// ------------------------------------------
// MODAL DE ADICIONAR GASTO
// ------------------------------------------

const fab =
    document.getElementById("fab");

const modalOverlay =
    document.getElementById("modalOverlay");

const modalClose =
    document.getElementById("modalClose");


if (fab) {

    fab.addEventListener("click", () => {

        modalOverlay.classList.add("active");

    });

}


if (modalClose) {

    modalClose.addEventListener("click", () => {

        modalOverlay.classList.remove("active");

    });

}


if (modalOverlay) {

    modalOverlay.addEventListener("click", (event) => {

        if (event.target === modalOverlay) {

            modalOverlay.classList.remove("active");

        }

    });

}
```
             