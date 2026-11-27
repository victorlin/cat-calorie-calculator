document.addEventListener('DOMContentLoaded', () => {
    const tableBody = document.querySelector('#calorieTable tbody');
    const addRowBtn = document.querySelector('#addRowBtn');
    const totalCaloriesStrong = document.querySelector('#totalCalories');

    // Conversion rates to a base unit (grams)
    const unitToGrams = {
        gram: 1,
        kg: 1000,
        ounce: 28.3495
    };

    function calculateRow(row) {
        const densityInput = row.querySelector('.density-input').valueAsNumber || 0;
        const densityUnit = row.querySelector('.density-unit').value;
        const amountInput = row.querySelector('.amount-input').valueAsNumber || 0;
        const amountUnit = row.querySelector('.amount-unit').value;
        const caloriesCell = row.querySelector('.calories-output');

        // Convert density to calories per gram
        const caloriesPerGram = densityInput / unitToGrams[densityUnit];
        
        // Convert amount to grams
        const amountInGrams = amountInput * unitToGrams[amountUnit];
        
        // Calculate total calories for this row and round to nearest whole number
        const calories = Math.round(caloriesPerGram * amountInGrams);
        
        caloriesCell.textContent = calories;
        
        updateTotal();
    }

    function updateTotal() {
        let total = 0;
        document.querySelectorAll('.calories-output').forEach(cell => {
            total += parseInt(cell.textContent, 10) || 0;
        });
        totalCaloriesStrong.textContent = total;
    }

    function addRow() {
        const row = document.createElement('tr');
        
        row.innerHTML = `
            <td><button class="remove-row-btn">–</button></td>
            <td><input type="text"></td>
            <td>
                <input type="number" class="density-input" step="any">
                <select class="density-unit">
                    <option value="kg">/kg</option>
                    <option value="gram">/g</option>
                    <option value="ounce">/oz</option>
                </select>
            </td>
            <td>
                <input type="number" class="amount-input" step="any">
                <select class="amount-unit">
                    <option value="gram">g</option>
                    <option value="ounce">oz</option>
                </select>
            </td>
            <td class="calories-output">0</td>
        `;

        // Add event listener for the remove button
        row.querySelector('.remove-row-btn').addEventListener('click', () => {
            row.remove();
            updateTotal();
        });

        // Add event listeners to recalculate on change
        const inputs = row.querySelectorAll('input, select');
        inputs.forEach(input => {
            input.addEventListener('input', () => calculateRow(row));
        });

        tableBody.appendChild(row);
    }

    addRowBtn.addEventListener('click', addRow);
    
    // Add an initial row on load
    addRow();
});