
document.addEventListener('DOMContentLoaded', () => {

    // =====================================
    // MENU LATERAL RESPONSIVO
    // =====================================
    const hamburger = document.getElementById('hamburger');
    const sidebar = document.getElementById('sidebar');
    const sidebarOverlay = document.getElementById('sidebarOverlay');

    function abrirMenu() {
        sidebar.classList.add('open');
        sidebarOverlay.classList.add('open');
        hamburger.setAttribute('aria-expanded', 'true');
    }

    function fecharMenu() {
        sidebar.classList.remove('open');
        sidebarOverlay.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
    }

    hamburger.addEventListener('click', () => {
        if (sidebar.classList.contains('open')) {
            fecharMenu();
        } else {
            abrirMenu();
        }
    });

    sidebarOverlay.addEventListener('click', fecharMenu);

    // Fecha o menu ao selecionar uma página
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', () => {
            fecharMenu();
        });
    });

    // =====================================
    // MODAL DE ADICIONAR GASTO
    // =====================================
    const fab = document.getElementById('fab');
    const modalOverlay = document.getElementById('modalOverlay');
    const modalClose = document.getElementById('modalClose');

    function abrirModal() {
        modalOverlay.classList.add('open');
        document.body.style.overflow = 'hidden';
    }

    function fecharModal() {
        modalOverlay.classList.remove('open');
        document.body.style.overflow = '';
    }

    fab.addEventListener('click', abrirModal);
    modalClose.addEventListener('click', fecharModal);

    // Fecha ao clicar fora da janela
    modalOverlay.addEventListener('click', (event) => {
        if (event.target === modalOverlay) {
            fecharModal();
        }
    });

    // Fecha ao pressionar ESC
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            fecharModal();
            fecharMenu();
        }
    });

    // =====================================
    // FORMULÁRIO DE GASTOS
    // =====================================
    const expenseForm = document.getElementById('expenseForm');
    const expenseMessage = document.getElementById('expenseMessage');

    expenseForm.addEventListener('submit', (event) => {
        event.preventDefault();

        if (!expenseForm.reportValidity()) {
            return;
        }
        const valor = Number(
            expenseForm.querySelector('[name="valor"]').value
        );

        if (!Number.isFinite(valor) || valor <= 0) {
            expenseMessage.textContent =
                'Informe um valor maior que zero.';
            return;
        }
        expenseMessage.textContent =
            'Formulário validado! A integração com o servidor ainda precisa ser implementada. Nenhum gasto foi salvo.';
    });

    // =====================================
    // FORMATAÇÃO DE VALORES
    // =====================================
    function formatarMoeda(valor) {
        return new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        }).format(Number(valor) || 0);
    }
    
    // =====================================
    // ATUALIZAÇÃO DO NOME DO USUÁRIO
    // =====================================
    function atualizarUsuario(nome) {
        if (!nome || !nome.trim()) return;

        const nomeCompleto = nome.trim();
        const partesNome = nomeCompleto.split(/\s+/);

        const iniciais = partesNome.length > 1
            ? partesNome[0][0] + partesNome[partesNome.length - 1][0]
            : partesNome[0][0];

        document.getElementById('userGreeting').textContent =
            partesNome[0];

        document.getElementById('userName').textContent =
            nomeCompleto;

        document.getElementById('userAvatar').textContent =
            iniciais.toUpperCase();
    }

    // =====================================
    // ATUALIZAÇÃO DOS CARDS FINANCEIROS
    // =====================================
    function atualizarResumoFinanceiro(dados) {
        document.getElementById('saldoTotal').textContent =
            formatarMoeda(dados.saldoTotal);

        document.getElementById('totalReceitas').textContent =
            formatarMoeda(dados.totalReceitas);

        document.getElementById('totalGastos').textContent =
            formatarMoeda(dados.totalGastos);

        document.getElementById('economiaMes').textContent =
            formatarMoeda(dados.economiaMes);
    }

    // funções disponíveis para integração futura
    window.atualizarUsuario = atualizarUsuario;
    window.atualizarResumoFinanceiro = atualizarResumoFinanceiro;
});
