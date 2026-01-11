$(document).ready(function() {
    
    // 1. INICIALIZACIÓN DE SALDO
    if (localStorage.getItem('walletBalance') === null) {
        localStorage.setItem('walletBalance', '500000');
    }

    // 2. ACTUALIZAR VISTAS
    updateBalanceDisplay();
    renderContacts();
    renderTransactions();

    // 3. LOGIN
    $('#loginForm').on('submit', function(e) {
        e.preventDefault();
        const email = $('#email').val();
        const pass = $('#password').val();
        if (email === "user@wallet.com" && pass === "123456") {
            window.location.href = 'menu.html';
        } else {
            alert("Usuario o contraseña incorrectos");
        }
    });

    // 4. DEPÓSITO (Corregido para evitar comas y procesar números)
    $('#depositForm').on('submit', function(e) {
        e.preventDefault();
        let rawValue = $('#depositAmount').val();
        let amount = parseInt(rawValue, 10);

        if (isNaN(amount) || amount <= 0) {
            alert("Por favor, ingrese un monto válido (solo números).");
            return;
        }

        let currentBalance = parseFloat(localStorage.getItem('walletBalance')) || 0;
        currentBalance += amount;
        
        localStorage.setItem('walletBalance', currentBalance.toString());
        saveTransaction("Depósito realizado", amount);
        
        alert("Depósito exitoso");
        window.location.href = 'menu.html';
    });

    // 5. ENVIAR DINERO
    $('#sendMoneyForm').on('submit', function(e) {
        e.preventDefault();
        let amount = parseFloat($('#sendAmount').val());
        let recipient = $('#contactSelect').val();
        let currentBalance = parseFloat(localStorage.getItem('walletBalance')) || 0;

        if (!recipient) {
            alert("Seleccione un destinatario");
            return;
        }
        if (amount > currentBalance) {
            alert("Saldo insuficiente");
            return;
        }
        // --- NUEVO: VALIDACIÓN DE SALDO EN TIEMPO REAL ---
    // Esto se ejecuta cada vez que el usuario escribe en el campo de monto
    $('#sendAmount').on('input', function() {
        const amount = parseFloat($(this).val()) || 0;
        const currentBalance = parseFloat(localStorage.getItem('walletBalance')) || 0;
        const $btn = $('#sendMoneyForm button[type="submit"]');
        const $errorMsg = $('#balanceError');

        if (amount > currentBalance) {
            $errorMsg.removeClass('d-none'); // Muestra el mensaje de error
            $btn.prop('disabled', true);     // Desactiva el botón de enviar
            $(this).addClass('is-invalid');  // Pone el borde del cuadro en rojo (Bootstrap)
        } else {
            $errorMsg.addClass('d-none');    // Esconde el mensaje si el monto es válido
            $btn.prop('disabled', false);    // Reactiva el botón
            $(this).removeClass('is-invalid');
        }
    });
        currentBalance -= amount;
        localStorage.setItem('walletBalance', currentBalance.toString());
        saveTransaction("Envío a " + recipient, -amount);
        
        alert("Transferencia exitosa");
        window.location.href = 'menu.html';
    });

    // 6. NUEVO CONTACTO
    $('#newContactForm').on('submit', function(e) {
        e.preventDefault();
        let name = $('#newName').val();
        let id = $('#newId').val();
        let contacts = JSON.parse(localStorage.getItem('walletContacts')) || [
            { name: "Juan Pérez", id: "12.345.678-9" },
            { name: "María López", id: "18.765.432-k" }
        ];

        contacts.push({ name: name, id: id });
        localStorage.setItem('walletContacts', JSON.stringify(contacts));
        
        renderContacts();
        this.reset();
        
        let modalElement = document.getElementById('newContactModal');
        if (modalElement) {
            let modalInstance = bootstrap.Modal.getInstance(modalElement);
            modalInstance.hide();
        }
    });
});

// --- FUNCIONES AUXILIARES ---

function updateBalanceDisplay() {
    let balanceSpan = $('#currentBalance');
    if (balanceSpan.length > 0) {
        let balance = parseFloat(localStorage.getItem('walletBalance')) || 0;
        balanceSpan.text(balance.toLocaleString('es-CL'));
    }
}

function renderContacts() {
    let $select = $('#contactSelect');
    if ($select.length === 0) return;
    let contacts = JSON.parse(localStorage.getItem('walletContacts')) || [
        { name: "Juan Pérez", id: "12.345.678-9" },
        { name: "María López", id: "18.765.432-k" }
    ];
    $select.html('<option value="" selected disabled>Seleccione...</option>');
    contacts.forEach(function(c) {
        $select.append('<option value="' + c.name + '">' + c.name + ' (' + c.id + ')</option>');
    });
}

function saveTransaction(type, amount) {
    let transactions = JSON.parse(localStorage.getItem('walletTransactions')) || [];
    let newEntry = {
        date: new Date().toLocaleDateString() + " " + new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}),
        type: type,
        amount: amount
    };
    transactions.unshift(newEntry);
    localStorage.setItem('walletTransactions', JSON.stringify(transactions));
}

function renderTransactions() {
    // Cambiamos el ID para que coincida con tu HTML
    let $tableBody = $('#transactionHistory'); 
    
    if ($tableBody.length === 0) return;

    let transactions = JSON.parse(localStorage.getItem('walletTransactions')) || [];
    $tableBody.empty();

    if (transactions.length === 0) {
        $tableBody.append('<tr><td colspan="4" class="text-center text-muted">No hay movimientos registrados</td></tr>');
        return;
    }

    transactions.forEach(function(t) {
        let color = t.amount >= 0 ? 'text-success' : 'text-danger';
        let montoFormateado = (t.amount >= 0 ? '+' : '') + t.amount.toLocaleString('es-CL');
        
        $tableBody.append(
            '<tr>' +
                '<td>' + t.date + '</td>' +
                '<td>' + t.type + '</td>' +
                '<td>' + (t.amount >= 0 ? 'Abono' : 'Cargo') + '</td>' +
                '<td class="' + color + ' fw-bold text-end">' + montoFormateado + '</td>' +
            '</tr>'
        );
    });
}
// --- PUNTO 7: INTEGRIDAD Y PERSISTENCIA ---
function validarEstadoInicial() {
    // Si por algún error el saldo quedó como NaN, lo reseteamos a 500.000
    let currentBalance = localStorage.getItem('walletBalance');
    if (currentBalance === null || isNaN(parseFloat(currentBalance))) {
        localStorage.setItem('walletBalance', '500000');
    }
    
    // Si no hay lista de contactos, creamos la base inicial
    if (localStorage.getItem('walletContacts') === null) {
        const initialContacts = [
            { name: "Juan Pérez", id: "12.345.678-9" },
            { name: "María López", id: "18.765.432-k" }
        ];
        localStorage.setItem('walletContacts', JSON.stringify(initialContacts));
    }
}

// Llamar a la validación de inmediato
validarEstadoInicial();
$('#sendMoneyForm').on('submit', function(e) {
    e.preventDefault();
    const $btn = $(this).find('button[type="submit"]');
    const amount = parseFloat($('#sendAmount').val());
    const recipient = $('#contactSelect').val();

    // Bloqueamos el botón y mostramos carga
    $btn.prop('disabled', true).html('<span class="spinner-border spinner-border-sm"></span> Procesando...');

    setTimeout(() => {
        let balance = parseFloat(localStorage.getItem('walletBalance'));
        balance -= amount;
        
        localStorage.setItem('walletBalance', balance.toString());
        saveTransaction("Envío a " + recipient, -amount);

        // Feedback de éxito más elegante
        alert(`✅ ¡Transferencia Exitosa!\nEnviaste $${amount.toLocaleString('es-CL')} a ${recipient}.`);
        window.location.href = 'menu.html';
    }, 1500); // Simula 1.5 segundos de procesamiento bancario
});
// Lógica de Salida segura
$('.btn-logout').on('click', function(e) {
    e.preventDefault();
    if(confirm("¿Estás seguro que deseas cerrar sesión?")) {
        window.location.href = 'index.html';
    }
});