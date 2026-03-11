function calculate() {
    const getValue = (id) => Number(document.getElementById(id).value) || 0;

    const denoms = [500, 200, 100, 50, 20, 10];
    const counts = {};
    const totals = {};

    denoms.forEach(d => {
        counts[d] = getValue('n' + d);
        totals[d] = counts[d] * d;
    });

    const grandTotal = Object.values(totals).reduce((a, b) => a + b, 0);

    let result = `       CASH BREAKDOWN\n`;
    result += `----------------------------\n`;
    result += `DENOM   QTY         AMOUNT\n`;
    result += `----------------------------\n`;

    denoms.forEach(denom => {
        const qtyStr = counts[denom].toString().padEnd(5);
        const amtStr = totals[denom].toLocaleString('en-IN').padStart(9);
        result += `${denom.toString().padEnd(4)} x ${qtyStr} = ₹${amtStr}\n`;
    });

    result += `----------------------------\n`;
    result += `TOTAL:          ₹${grandTotal.toLocaleString('en-IN').padStart(10)}\n`;
    result += `----------------------------`;

    document.getElementById("output").textContent = result;
}

function resetCounter() {
    const inputs = document.querySelectorAll('input[type="number"]');
    inputs.forEach(input => input.value = ""); 
    calculate(); 
}

// Initial run
window.onload = calculate;