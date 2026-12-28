function calculateTax(amount, taxRate) {
    if (!Number.isFinite(amount) || amount < 0) {
        throw new Error("Invalid amount");
    }

    if (!Number.isFinite(taxRate) || taxRate < 0 || taxRate > 100) {
        throw new Error("Invalid tax rate");
    }

    return Number((amount * taxRate / 100).toFixed(2));
}

function calculateTotal(amount, taxRate) {
    return Number((amount + calculateTax(amount, taxRate)).toFixed(2));
}

if (typeof module !== "undefined" && module.exports) {
    if (typeof module !== "undefined" && module.exports) {
    module.exports = { calculateTax, calculateTotal };
}
}

if (typeof document !== "undefined") {
    const form = document.getElementById("taxForm");

    if (form) {
        form.addEventListener("submit", function(event) {
            event.preventDefault();

            const amount = Number(document.getElementById("amount").value);
            const taxRate = Number(document.getElementById("taxRate").value);
            const error = document.getElementById("error");
            const results = document.getElementById("results");

            error.textContent = "";
            results.hidden = true;

            try {
                if (document.getElementById("amount").value.trim() === "" ||
                    document.getElementById("taxRate").value.trim() === "") {
                    throw new Error("Please fill in all fields.");
                }

                const tax = calculateTax(amount, taxRate);
                const total = calculateTotal(amount, taxRate);

                const formatCurrency = value =>
                    "AED " + value.toFixed(2);

                document.getElementById("baseAmount").textContent =
                    formatCurrency(amount);

                document.getElementById("taxAmount").textContent =
                    formatCurrency(tax);

                document.getElementById("totalAmount").textContent =
                    formatCurrency(total);

                results.hidden = false;

            } catch (err) {
                error.textContent = err.message;
            }
        });
    }
}
