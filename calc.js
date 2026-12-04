function calculate() {
    const initialInput = document.getElementById('amount');
    const termSelect = document.getElementById('term');
    const rateInput = document.getElementById('rate');

    const resInitial = document.getElementById('res-initial');
    const resFinal = document.getElementById('res-final');

    const barInitial = document.getElementById('bar-initial');
    const barFinal = document.getElementById('bar-final');

    const initial = parseFloat(initialInput.value) || 0;
    const years = parseFloat(termSelect.value) || 0;
    const rate = parseFloat(rateInput.value) || 0;
    const interest = rate / 100;

    const result = Math.round(initial * Math.pow(1 + interest, years));

    resInitial.textContent = initial;
    resFinal.textContent = result;

    if (initial > 0) {
        barInitial.style.height = '100px';
        let ratio = (result / initial) * 100;
        if (ratio > 200) ratio = 200;
        barFinal.style.height = ratio + 'px';
    } else {
        barInitial.style.height = '0px';
        barFinal.style.height = '0px';
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const inputs = document.querySelectorAll('input, select');
    inputs.forEach(el => {
        el.addEventListener('input', calculate);
        el.addEventListener('change', calculate);
    });
    calculate();
});