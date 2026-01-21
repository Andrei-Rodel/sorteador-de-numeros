document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('sorteio-form');
    const btnSortear = document.getElementById('sortear-btn');
    const resultadosDiv = document.getElementById('resultados');

    btnSortear.addEventListener('click', function() {
        const quantidade = parseInt(document.getElementById('quantidade').value);
        const min = parseInt(document.getElementById('min').value);
        const max = parseInt(document.getElementById('max').value);
        const naoRepetir = document.getElementById('nao-repetir').checked;

        // Validações básicas
        if (min >= max) {
            alert('O mínimo deve ser menor que o máximo.');
            return;
        }
        if (naoRepetir && (max - min + 1) < quantidade) {
            alert('O intervalo é insuficiente para sortear números únicos.');
            return;
        }

        // Limpa resultados anteriores
        resultadosDiv.innerHTML = '';

        // Sorteia os números
        const sorteados = [];
        const range = max - min + 1;
        for (let i = 0; i < quantidade; i++) {
            let numero;
            do {
                numero = Math.floor(Math.random() * range) + min;
            } while (naoRepetir && sorteados.includes(numero));
            sorteados.push(numero);
        }

        // Exibe os resultados com animação
        sorteados.forEach((num, index) => {
            setTimeout(() => {
                const numeroEl = document.createElement('span');
                numeroEl.className = 'numero';
                numeroEl.textContent = num;
                resultadosDiv.appendChild(numeroEl);
            }, index * 200); // Animação sequencial
        });
    });
});