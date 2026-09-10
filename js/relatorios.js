/* ===== Dados ===== */
const monthlyData = {
    labels: ['Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul'],
    receitas: [6200, 6800, 7100, 7600, 7900, 8250],
    gastos: [4300, 4600, 5400, 4900, 5300, 5120]
};

const categoryData = [
    { name: 'Mercado', value: 1450, color: '#5C6BC0' },
    { name: 'Alimentação', value: 980, color: '#25258F' },
    { name: 'Transporte', value: 620, color: '#8E9AAF' },
    { name: 'Saúde', value: 540, color: '#4CAF50' },
    { name: 'Lazer', value: 890, color: '#FFB74D' },
    { name: 'Outros', value: 640, color: '#B0BEC5' }
];

const summaryData = [
    { category: 'Mercado', receitas: 0, gastos: 1450 },
    { category: 'Alimentação', receitas: 0, gastos: 980 },
    { category: 'Transporte', receitas: 0, gastos: 620 },
    { category: 'Saúde', receitas: 0, gastos: 540 },
    { category: 'Lazer', receitas: 0, gastos: 890 },
    { category: 'Outros', receitas: 0, gastos: 640 },
    { category: 'Salário', receitas: 8250, gastos: 0 },
    { category: 'Freelance', receitas: 3000, gastos: 0 },
    { category: 'Investimentos', receitas: 350, gastos: 0 },
    { category: 'Bônus', receitas: 500, gastos: 0 },
];

const brl = (v) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BR' });

/* ===== Gráfico de Pizza ===== */
const pieCtx = document.getElementById('pieChart');
if (pieCtx) {
    new Chart(pieCtx, {
        type: 'doughnut',
        data: {
            labels: categoryData.map(c => c.name),
            datasets: [{
                data: categoryData.map(c => c.value),
                backgroundColor: categoryData.map(c => c.color),
                borderWidth: 0,
                hoverOffset: 6
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '60%',
            animation: { duration: 900, easing: 'easeOutQuart' },
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 16,
                        font: { family: 'Montserrat', size: 11 },
                        usePointStyle: true,
                        pointStyleWidth: 10
                    }
                },
                tooltip: {
                    callbacks: {
                        label: (ctx) => `${ctx.label}: ${brl(ctx.raw)}`
                    }
                }
            }
        }
    });
}

/* ===== Gráfico de Barras ===== */
const barCtx = document.getElementById('barChart');
if (barCtx) {
    new Chart(barCtx, {
        type: 'bar',
        data: {
            labels: categoryData.map(c => c.name),
            datasets: [{
                label: 'Gastos',
                data: categoryData.map(c => c.value),
                backgroundColor: categoryData.map(c => c.color),
                borderRadius: 6,
                borderSkipped: false,
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            animation: { duration: 900, easing: 'easeOutQuart' },
            plugins: {
                legend: { display: false },
                tooltip: {
                    callbacks: {
                        label: (ctx) => `Gastos: ${brl(ctx.raw)}`
                    }
                }
            },
            scales: {
                y: {
                    grid: { color: '#eeeeee' },
                    ticks: { callback: (v) => 'R$ ' + (v / 1000) + 'k', color: '#7c7f96', font: { family: 'Montserrat' } }
                },
                x: {
                    grid: { display: false },
                    ticks: { color: '#7c7f96', font: { family: 'Montserrat' } }
                }
            }
        }
    });
}

/* ===== Gráfico de Linha ===== */
const lineCtx = document.getElementById('lineChart');
if (lineCtx) {
    new Chart(lineCtx, {
        type: 'line',
        data: {
            labels: monthlyData.labels,
            datasets: [
                {
                    label: 'Receitas',
                    data: monthlyData.receitas,
                    borderColor: '#2FA86A',
                    backgroundColor: 'rgba(47,168,106,0.12)',
                    tension: 0.4,
                    fill: true,
                    pointRadius: 4,
                    pointBackgroundColor: '#2FA86A',
                    borderWidth: 3
                },
                {
                    label: 'Gastos',
                    data: monthlyData.gastos,
                    borderColor: '#E15554',
                    backgroundColor: 'rgba(225,85,84,0.08)',
                    tension: 0.4,
                    fill: true,
                    pointRadius: 4,
                    pointBackgroundColor: '#E15554',
                    borderWidth: 3
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            animation: { duration: 900, easing: 'easeOutQuart' },
            plugins: {
                legend: {
                    position: 'top',
                    labels: {
                        font: { family: 'Montserrat', size: 12 },
                        usePointStyle: true,
                        padding: 16
                    }
                },
                tooltip: {
                    callbacks: {
                        label: (ctx) => `${ctx.dataset.label}: ${brl(ctx.raw)}`
                    }
                }
            },
            scales: {
                y: {
                    grid: { color: '#eeeeee' },
                    ticks: { callback: (v) => 'R$ ' + (v / 1000) + 'k', color: '#7c7f96', font: { family: 'Montserrat' } }
                },
                x: {
                    grid: { display: false },
                    ticks: { color: '#7c7f96', font: { family: 'Montserrat' } }
                }
            }
        }
    });
}

/* ===== Tabela de Resumo ===== */
const summaryBody = document.getElementById('summaryBody');
if (summaryBody) {
    // Filtrar apenas categorias com dados
    const filteredSummary = summaryData.filter(s => s.receitas > 0 || s.gastos > 0);
    const totalReceitas = filteredSummary.reduce((sum, s) => sum + s.receitas, 0);
    const totalGastos = filteredSummary.reduce((sum, s) => sum + s.gastos, 0);

    summaryBody.innerHTML = filteredSummary.map(s => {
        const saldo = s.receitas - s.gastos;
        const saldoClass = saldo >= 0 ? 'positive' : 'negative';
        const saldoSign = saldo >= 0 ? '+' : '-';
        return `
            <tr>
                <td style="font-weight: 600;">${s.category}</td>
                <td style="color: var(--success);">${s.receitas > 0 ? brl(s.receitas) : '-'}</td>
                <td style="color: var(--danger);">${s.gastos > 0 ? brl(s.gastos) : '-'}</td>
                <td class="tx-value ${saldoClass}">${saldo !== 0 ? `${saldoSign} ${brl(Math.abs(saldo))}` : '-'}</td>
            </tr>
        `;
    }).join('');

    // Adicionar linha de total
    const totalSaldo = totalReceitas - totalGastos;
    const totalSaldoClass = totalSaldo >= 0 ? 'positive' : 'negative';
    const totalSaldoSign = totalSaldo >= 0 ? '+' : '-';
    summaryBody.innerHTML += `
        <tr style="font-weight: 700; border-top: 2px solid var(--light-gray);">
            <td>TOTAL</td>
            <td style="color: var(--success);">${brl(totalReceitas)}</td>
            <td style="color: var(--danger);">${brl(totalGastos)}</td>
            <td class="tx-value ${totalSaldoClass}">${totalSaldoSign} ${brl(Math.abs(totalSaldo))}</td>
        </tr>
    `;
}

/* ===== Filtro de período ===== */
document.getElementById('periodFilter')?.addEventListener('change', function() {
    // Simulação de mudança de período
    const period = this.value;
    const periodLabels = {
        'mes': 'Este Mês',
        'trimestre': 'Último Trimestre',
        'semestre': 'Último Semestre',
        'ano': 'Este Ano'
    };
    // Notificação simples
    const header = document.querySelector('.greeting p');
    if (header) {
        header.textContent = `Análise: ${periodLabels[period] || 'Período selecionado'}`;
    }
});

/* ===== Sidebar ===== */
const sidebar = document.getElementById('sidebar');
const hamburger = document.getElementById('hamburger');
const sidebarOverlay = document.getElementById('sidebarOverlay');

function closeSidebar() {
    sidebar.classList.remove('open');
    sidebarOverlay.classList.remove('open');
}

if (hamburger) {
    hamburger.addEventListener('click', () => {
        sidebar.classList.toggle('open');
        sidebarOverlay.classList.toggle('open');
    });
}

if (sidebarOverlay) {
    sidebarOverlay.addEventListener('click', closeSidebar);
}

document.querySelectorAll('.nav-item[data-view]').forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        document.querySelectorAll('.nav-item[data-view]').forEach(i => i.classList.remove('active'));
        item.classList.add('active');
        closeSidebar();
    });
});