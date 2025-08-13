document.getElementById('calculateBtn').addEventListener('click', function() {
    const units = document.getElementById('units').value;
    if (units === '' || units < 0) {
        alert('Please enter a valid number of units.');
        return;
    }

    const consumedUnits = parseInt(units);
    let costOfElectricity = 0;
    const fixedCharges = 50; // Placeholder fixed charges

    // Placeholder tariff structure
    if (consumedUnits <= 100) {
        costOfElectricity = consumedUnits * 10;
    } else if (consumedUnits <= 300) {
        costOfElectricity = (100 * 10) + ((consumedUnits - 100) * 15);
    } else if (consumedUnits <= 500) {
        costOfElectricity = (100 * 10) + (200 * 15) + ((consumedUnits - 300) * 20);
    } else {
        costOfElectricity = (100 * 10) + (200 * 15) + (200 * 20) + ((consumedUnits - 500) * 25);
    }

    const taxes = costOfElectricity * 0.15; // 15% tax
    const totalBill = costOfElectricity + fixedCharges + taxes;

    document.getElementById('result-units').textContent = consumedUnits;
    document.getElementById('cost-of-electricity').textContent = costOfElectricity.toFixed(2);
    document.getElementById('fixed-charges').textContent = fixedCharges.toFixed(2);
    document.getElementById('taxes').textContent = taxes.toFixed(2);
    document.getElementById('total-bill').textContent = totalBill.toFixed(2);

    const resultDiv = document.getElementById('result');
    resultDiv.classList.add('show');
});
