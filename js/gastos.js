/* ===== Dados mock de Gastos ===== */
const expenseData = [
    { id: 1, name: 'McDonald\'s', category: 'Alimentação', date: '24 Jul 2026', value: 45.90, description: 'Lanche do almoço' },
    { id: 2, name: 'Posto Shell', category: 'Transporte', date: '10 Jul 2026', value: 180.00, description: 'Abastecimento completo' },
    { id: 3, name: 'Supermercado Pague Menos', category: 'Mercado', date: '06 Jul 2026', value: 320.00, description: 'Compras do mês' },
    { id: 4, name: 'Restaurante Sabor & Arte', category: 'Alimentação', date: '19 Jul 2026', value: 134.90, description: 'Jantar com amigos' },
    { id: 5, name: 'Uber', category: 'Transporte', date: '18 Jul 2026', value: 42.50, description: 'Viagem para o trabalho' },
    { id: 6, name: 'Academia Fit Plus', category: 'Saúde', date: '15 Jul 2026', value: 119.90, description: 'Mensalidade' },
    { id: 7, name: 'Cinema', category: 'Lazer', date: '12 Jul 2026', value: 68.00, description: 'Filme + pipoca' },
    { id: 8, name: 'Farmácia Droga Raia', category: 'Saúde', date: '08 Jul 2026', value: 89.50, description: 'Medicamentos' },
    { id: 9, name: 'Ifood', category: 'Alimentação', date: '05 Jul 2026', value: 56.80, description: 'Delivery' },
    { id: 10, name: 'Estacionamento', category: 'Transporte', date: '03 Jul 2026', value: 25.00, description: '' },
];

const categoryIcons = {
    'Mercado': 'fa-cart-shopping',
    'Alimentação': 'fa-utensils',
    'Transporte': 'fa-car',
    'Saúde': 'fa-heart-pulse',
    'Lazer': 'fa-film',
    'Outros': 'fa-ellipsis'
};

const categoryColors = {
    'Mercado': '#5C6BC0',
    'Alimentação': '#25258F',
    'Transporte': '#8E9AAF',
    'Saúde': '#4CAF50',
    'Lazer': '#FFB74D',
    'Outros': '#B0BEC5'
};

const brl = (v) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BR' });

/* ===== Renderizar gastos ===== */
function renderExpenses(expenses) {
    const container = document.getElementById('expenseList');
    if (!container) return;

    if (expenses.length === 0) {
        container.innerHTML = `
            <div class="panel" style="text-align: center; padding: 40px;">
                <i class="fa-solid fa-inbox" style="font-size: 48px; color: var(--text-muted);"></i>
                <p style="color: var(--text-muted); margin-top: 16px;">Nenhum gasto encontrado</p>
            </div>
        `;
        return;
    }

    container.innerHTML = expenses.map(exp => `
        <div class="panel expense-card" data-id="${exp.id}" style="padding: 16px 20px; display: flex; align-items: center; gap: 16px; animation: fadeUp 0.3s ease both;">
            <div class="tx-icon" style="background: ${categoryColors[exp.category] || '#B0BEC5'}; color: white; width: 44px; height: 44px; min-width: 44px; border-radius: 12px;">
                <i class="fa-solid ${categoryIcons[exp.category] || 'fa-tag'}"></i>
            </div>
            <div style="flex: 1;">
                <div style="font-weight: 600; font-size: 14px;">${exp.name}</div>
                <div style="display: flex; gap: 12px; font-size: 12px; color: var(--text-muted);">
                    <span>${exp.category}</span>
                    <span>•</span>
                    <span>${exp.date}</span>
                    ${exp.description ? `<span>•</span><span>${exp.description}</span>` : ''}
                </div>
            </div>
            <div style="text-align: right;">
                <div style="font-weight: 700; color: var(--danger);">- ${brl(exp.value)}</div>
            </div>
            <button class="expense-menu-btn" data-id="${exp.id}" style="background: none; border: none; font-size: 18px; color: var(--text-muted); cursor: pointer; padding: 8px;">
                <i class="fa-solid fa-ellipsis-vertical"></i>
            </button>
        </div>
    `).join('');

    // Atualizar total
    const total = expenses.reduce((sum, e) => sum + e.value, 0);
    document.getElementById('totalDisplay').textContent = `- ${brl(total)}`;

    // Eventos dos botões de menu
    document.querySelectorAll('.expense-menu-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const id = parseInt(btn.dataset.id);
            openActionModal(id, 'expense');
        });
    });
}

/* ===== Filtros ===== */
let currentExpenses = [...expenseData];
let sortAsc = false;

function filterExpenses() {
    const search = document.getElementById('searchInput').value.toLowerCase();
    const category = document.getElementById('categoryFilter').value;

    let filtered = expenseData.filter(exp => {
        const matchName = exp.name.toLowerCase().includes(search);
        const matchCategory = !category || exp.category === category;
        return matchName && matchCategory;
    });

    if (sortAsc) {
        filtered.sort((a, b) => a.date.localeCompare(b.date));
    } else {
        filtered.sort((a, b) => b.date.localeCompare(a.date));
    }

    currentExpenses = filtered;
    renderExpenses(filtered);
}

document.addEventListener('DOMContentLoaded', () => {
    renderExpenses(expenseData);

    document.getElementById('searchInput').addEventListener('input', filterExpenses);
    document.getElementById('categoryFilter').addEventListener('change', filterExpenses);
    document.getElementById('sortDateBtn').addEventListener('click', () => {
        sortAsc = !sortAsc;
        document.getElementById('sortDateBtn').innerHTML = `<i class="fa-solid ${sortAsc ? 'fa-arrow-down-wide-short' : 'fa-arrow-up-wide-short'}"></i> ${sortAsc ? 'Mais antigos' : 'Mais recentes'}`;
        filterExpenses();
    });
});

/* ===== Modal ===== */
const modalOverlay = document.getElementById('modalOverlay');
const actionModalOverlay = document.getElementById('actionModalOverlay');
const fab = document.getElementById('fab');
const modalClose = document.getElementById('modalClose');
const modalCancel = document.getElementById('modalCancel');
const actionModalClose = document.getElementById('actionModalClose');
const actionCancelBtn = document.getElementById('actionCancelBtn');

function openModal() {
    modalOverlay.classList.add('open');
}

function closeModal() {
    modalOverlay.classList.remove('open');
    document.getElementById('expenseForm').reset();
}

function openActionModal(id, type) {
    window.currentActionId = id;
    window.currentActionType = type;
    actionModalOverlay.classList.add('open');
}

function closeActionModal() {
    actionModalOverlay.classList.remove('open');
}

if (fab) fab.addEventListener('click', openModal);
if (modalClose) modalClose.addEventListener('click', closeModal);
if (modalCancel) modalCancel.addEventListener('click', closeModal);
if (actionModalClose) actionModalClose.addEventListener('click', closeActionModal);
if (actionCancelBtn) actionCancelBtn.addEventListener('click', closeActionModal);

if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) closeModal();
    });
}

if (actionModalOverlay) {
    actionModalOverlay.addEventListener('click', (e) => {
        if (e.target === actionModalOverlay) closeActionModal();
    });
}

/* ===== Form de adicionar gasto ===== */
document.getElementById('expenseForm').addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('expenseName').value;
    const value = parseFloat(document.getElementById('expenseValue').value);
    const category = document.getElementById('expenseCategory').value;
    const date = document.getElementById('expenseDate').value;
    const description = document.getElementById('expenseDescription').value;

    if (!name || !value || !category || !date) return;

    const newExpense = {
        id: Math.max(...expenseData.map(e => e.id)) + 1,
        name,
        value,
        category,
        date: new Date(date).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' }).replace(/\./g, ''),
        description
    };

    expenseData.push(newExpense);
    filterExpenses();
    closeModal();
});

/* ===== Ações (editar/excluir) ===== */
document.getElementById('editActionBtn').addEventListener('click', () => {
    const id = window.currentActionId;
    const expense = expenseData.find(e => e.id === id);
    if (!expense) return;

    closeActionModal();

    // Preencher o modal de adicionar com os dados
    document.getElementById('expenseName').value = expense.name;
    document.getElementById('expenseValue').value = expense.value;
    document.getElementById('expenseCategory').value = expense.category;
    document.getElementById('expenseDescription').value = expense.description || '';

    // Abrir modal de edição
    openModal();

    // Mudar comportamento do submit para editar
    const form = document.getElementById('expenseForm');
    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.textContent = 'Atualizar';

    // Guardar ID para edição
    form.dataset.editId = id;
});

document.getElementById('deleteActionBtn').addEventListener('click', () => {
    const id = window.currentActionId;
    if (confirm('Tem certeza que deseja excluir este gasto?')) {
        const index = expenseData.findIndex(e => e.id === id);
        if (index !== -1) {
            expenseData.splice(index, 1);
            filterExpenses();
            closeActionModal();
        }
    }
});

// Reset do formulário quando fechado
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('expenseForm');
    const observer = new MutationObserver(() => {
        if (!modalOverlay.classList.contains('open')) {
            form.reset();
            delete form.dataset.editId;
            const submitBtn = form.querySelector('button[type="submit"]');
            submitBtn.textContent = 'Salvar';
        }
    });
    observer.observe(modalOverlay, { attributes: true, attributeFilter: ['class'] });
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
    item.addEventListener('click', () => {
        closeSidebar();
    });
});