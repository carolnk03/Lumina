function getTransacoes() {
    return JSON.parse(localStorage.getItem('transacoes')) || [];
}

function salvarTransacoes(transacoes) {
    localStorage.setItem('transacoes', JSON.stringify(transacoes));
}