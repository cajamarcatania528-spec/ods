const btnProbar = document.getElementById('btn-probar');
const textoEstado = document.getElementById('texto-estado');
let hayFuga = false;

btnProbar.addEventListener('click', () => {
  hayFuga = !hayFuga;

  if (hayFuga) {
    textoEstado.innerHTML = 'Estado: ⚠️ ¡Alerta! Fuga detectada en la tubería';
    textoEstado.style.color = 'red';
    btnProbar.textContent = 'Detener simulación';
  } else {
    textoEstado.innerHTML = 'Estado: Todo normal 🟢';
    textoEstado.style.color = 'green';
    btnProbar.textContent = 'Simular fuga';
  }
});

const form = document.getElementById('form-contacto');
const mensaje = document.getElementById('mensaje');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const nombre = document.getElementById('nombre').value;
  mensaje.textContent = `¡Gracias ${nombre}! Pronto te daremos más info del proyecto.`;
  form.reset();
});