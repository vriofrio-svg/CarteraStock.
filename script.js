let catalog = [
    { id: 1, model: "Crossbody Clásica", color: "Beige", price: 28.00, stock: 5 },
    { id: 2, model: "Tote Bag Ejecutiva", color: "Negro", price: 42.50, stock: 3 }
];
let sales = [];

function addProduct() {
    const model = document.getElementById('bagModel').value.trim();
    const color = document.getElementById('bagColor').value.trim();
    const price = parseFloat(document.getElementById('bagPrice').value);
    const stock = parseInt(document.getElementById('bagStock').value);

    if (!model || !color || isNaN(price) || price <= 0 || isNaN(stock) || stock < 1) {
        alert('Completa todos los datos de la cartera correctamente.');
        return;
    }

    catalog.push({
        id: Date.now(),
        model,
        color,
        price,
        stock
    });

    document.getElementById('bagModel').value = '';
    document.getElementById('bagColor').value = '';
    document.getElementById('bagPrice').value = '';
    document.getElementById('bagStock').value = '';
    updateUI();
}

function registerSale() {
    const productId = parseInt(document.getElementById('productSelect').value);
    const qty = parseInt(document.getElementById('saleQty').value);
    const discount = parseFloat(document.getElementById('discountInput').value) || 0;

    if (isNaN(productId)) {
        alert('Selecciona una cartera del catálogo.');
        return;
    }

    const product = catalog.find(p => p.id === productId);
    if (!product || isNaN(qty) || qty < 1) {
        alert('Ingresa una cantidad válida.');
        return;
    }

    if (qty > product.stock) {
        alert(`Stock insuficiente. Solo quedan ${product.stock} unidades de este modelo.`);
        return;
    }

    if (discount < 0 || discount > 100) {
        alert('El descuento debe estar entre 0% y 100%.');
        return;
    }

    product.stock -= qty;
    const subtotal = product.price * qty;
    const total = subtotal - (subtotal * (discount / 100));

    sales.push({
        description: `${qty}x ${product.model} (${product.color})`,
        discount,
        qty,
        total
    });

    document.getElementById('saleQty').value = '1';
    document.getElementById('discountInput').value = '0';
    updateUI();
}

function updateUI() {
    const catalogList = document.getElementById('catalogList');
    const productSelect = document.getElementById('productSelect');
    catalogList.innerHTML = '';
    productSelect.innerHTML = '<option value="">Selecciona una cartera...</option>';

    catalog.forEach(item => {
        const li = document.createElement('li');
        const stockClass = item.stock <= 2 ? 'badge low' : 'badge';
        li.innerHTML = `
            <span><strong>${item.model}</strong> - ${item.color} ($${item.price.toFixed(2)})</span>
            <span class="${stockClass}">Stock: ${item.stock}</span>
        `;
        catalogList.appendChild(li);

        if (item.stock > 0) {
            const option = document.createElement('option');
            option.value = item.id;
            option.textContent = `${item.model} (${item.color}) - $${item.price.toFixed(2)}`;
            productSelect.appendChild(option);
        }
    });

    const salesList = document.getElementById('salesList');
    salesList.innerHTML = '';
    let totalUnits = 0;
    let totalRevenue = 0;

    sales.forEach(sale => {
        totalUnits += sale.qty;
        totalRevenue += sale.total;

        const li = document.createElement('li');
        const descText = sale.discount > 0 ? `${sale.description} (-${sale.discount}%)` : sale.description;
        li.innerHTML = `<span>${descText}</span> <strong>$${sale.total.toFixed(2)}</strong>`;
        salesList.appendChild(li);
    });

    document.getElementById('totalUnits').textContent = totalUnits;
    document.getElementById('totalRevenue').textContent = totalRevenue.toFixed(2);
}

function resetAll() {
    if (confirm('¿Seguro que deseas reiniciar las ventas y restaurar el catálogo?')) {
        catalog = [];
        sales = [];
        updateUI();
    }
}

updateUI();