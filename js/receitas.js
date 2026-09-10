/* ===== Modal "Adicionar Receita" ===== */

const fab = document.getElementById('fab');
const modalOverlay = document.getElementById('modalOverlay');
const modalClose = document.getElementById('modalClose');
const modalCancel = document.getElementById('modalCancel');
const incomeForm = document.getElementById('incomeForm');

/* Abrir modal */
function openModal() {
    modalOverlay.classList.add('open');
}

/* Fechar modal */
function closeModal() {
    modalOverlay.classList.remove('open');
}

/* Botão + */
if (fab) {
    fab.addEventListener('click', function(e) {
        e.preventDefault();
        openModal();
    });
}

/* Botão X */
if (modalClose) {
    modalClose.addEventListener('click', closeModal);
}

/* Botão Cancelar */
if (modalCancel) {
    modalCancel.addEventListener('click', closeModal);
}

/* Clicar fora do modal */
if (modalOverlay) {
    modalOverlay.addEventListener('click', function(e) {
        if (e.target === modalOverlay) {
            closeModal();
        }
    });
}

/* Salvar receita */
if (incomeForm) {
    incomeForm.addEventListener('submit', function(e) {
        e.preventDefault();

        closeModal();
        incomeForm.reset();

        alert('Receita adicionada com sucesso!');
    });
}