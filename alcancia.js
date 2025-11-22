document.getElementById('btnguardar').addEventListener("click", registrarAhorro);

function registrarAhorro(e) {
    e.preventDefault(); 
    
    const cantidadAhorroS = document.getElementById('billete').value;

    guardarMovimiento('ahorro', cantidadAhorroS);
    actualizarVista();
}

document.getElementById('formularioret').addEventListener("submit", elRetiro);

function elRetiro(e) {
    e.preventDefault(); 
    
    const inputRetiro = document.getElementById('cantidadret');
    const cantidadRetiro = parseFloat(inputRetiro.value);
    
    if (isNaN(cantidadRetiro) || cantidadRetiro <= 0) {
        alert('Ingresa un monto válido mayor a cero.');
        return;
    }
    
    const saldoActual = calcularSaldoTotal();
    
    if (cantidadRetiro > saldoActual) {
        alert(`Saldo Insuficiente. Saldo actual: $${saldoActual.toFixed(2)}`);
        return;
    }
    
    guardarMovimiento('retiro', cantidadRetiro);
    actualizarVista();
    
    inputRetiro.value = ''; 
}

const movi = "movimientosAlcancía";

function obtenerMovimientos() {
    return JSON.parse(localStorage.getItem(movi)) || [];
}

function calcularSaldoTotal() {
    const movimientos = obtenerMovimientos();
    return movimientos.reduce((total, mov) => {
        const cantidad = parseFloat(mov.cantidad); 
        return mov.tipo === 'ahorro' ? total + cantidad : total - cantidad;
    }, 0);
}

function guardarMovimiento(tipo, cantidad) {
    const movimientos = obtenerMovimientos();
    
    // Objeto de movimiento
    movimientos.push({
        tipo: tipo, 
        cantidad: parseFloat(cantidad), 
        fecha: new Date().toLocaleString('es-MX') 
    });

    localStorage.setItem(movi, JSON.stringify(movimientos));
}

function actualizarVista() {
    const saldo = calcularSaldoTotal();
    
    const saldoDiv = document.getElementById('saldoactual'); 
    
    saldoDiv.innerHTML = `$${saldo.toFixed(2)}`;
}

document.addEventListener("DOMContentLoaded", actualizarVista);