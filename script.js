// --- TABLA DE DOSIFICACIONES ACTUALIZADA (Valores para 1m3) ---
const DOSIFICACIONES = {
  "100": { cem: 242, are: 774, pie: 1170, agu: 171, adi: 2.76 },
  "140": { cem: 283, are: 640, pie: 1205, agu: 196, adi: 3.05 },
  "175": { cem: 255, are: 1066, pie: 753, agu: 201, adi: 3.12 },
  "210": { cem: 275, are: 1036, pie: 762, agu: 204, adi: 3.16 },
  "245": { cem: 300, are: 950, pie: 950, agu: 204, adi: 3.20 },
  "280": { cem: 315, are: 979, pie: 782, agu: 205, adi: 3.32 },
  "315": { cem: 335, are: 958, pie: 796, agu: 201, adi: 3.35 }
};

let fckActual = "210";

// Elementos
const inputs = {
  vol: document.getElementById('volumen'),
  cem: document.getElementById('cemento'),
  agu: document.getElementById('agua'), // Corregido orden para consistencia
  are: document.getElementById('arena'),
  pie: document.getElementById('piedra'),
  adi: document.getElementById('aditivo')
};

// Función para actualizar todos los campos basándose en un Volumen (factor)
function actualizarTodo(vol) {
  const mix = DOSIFICACIONES[fckActual];
  
  if (vol === 0 || isNaN(vol)) {
      Object.values(inputs).forEach(input => input.value = "");
      return;
  }

  inputs.vol.value = vol.toFixed(3);
  inputs.cem.value = (mix.cem * vol).toFixed(1);
  inputs.agu.value = (mix.agu * vol).toFixed(1);
  inputs.are.value = (mix.are * vol).toFixed(1);
  inputs.pie.value = (mix.pie * vol).toFixed(1);
  inputs.adi.value = (mix.adi * vol).toFixed(2);
}

// Escuchar cambios en cualquier input
Object.keys(inputs).forEach(key => {
  inputs[key].addEventListener('input', (e) => {
    const valor = parseFloat(e.target.value);
    const mix = DOSIFICACIONES[fckActual];
    
    if (isNaN(valor)) return;

    let nuevoFactor;
    
    if (key === 'vol') {
        nuevoFactor = valor;
    } else {
        // Obtenemos la propiedad correspondiente de la tabla de mezcla
        // Usamos el ID del input (cem, agu, are, pie, adi)
        const propiedadMix = key; 
        nuevoFactor = valor / mix[propiedadMix];
    }
    
    // Actualizamos todo excepto el campo que el usuario está escribiendo
    // para evitar que el cursor salte o se borre lo que escribe
    actualizarSegunFactor(nuevoFactor, key);
  });
});

function actualizarSegunFactor(f, origen) {
  const mix = DOSIFICACIONES[fckActual];
  
  if (origen !== 'vol') inputs.vol.value = f.toFixed(3);
  if (origen !== 'cem') inputs.cem.value = (mix.cem * f).toFixed(1);
  if (origen !== 'agu') inputs.agu.value = (mix.agu * f).toFixed(1);
  if (origen !== 'are') inputs.are.value = (mix.are * f).toFixed(1);
  if (origen !== 'pie') inputs.pie.value = (mix.pie * f).toFixed(1);
  if (origen !== 'adi') inputs.adi.value = (mix.adi * f).toFixed(2);
}

// Cambio de Resistencia
document.getElementById('resistenciaBtns').addEventListener('click', (e) => {
  if (e.target.classList.contains('btn-res')) {
      document.querySelectorAll('.btn-res').forEach(b => b.classList.remove('active'));
      e.target.classList.add('active');
      fckActual = e.target.getAttribute('data-fck');
      
      // Recalcular con el volumen que ya esté escrito
      const volActual = parseFloat(inputs.vol.value) || 0;
      if (volActual > 0) actualizarTodo(volActual);
  }
});

// Botón Limpiar
document.getElementById('btnLimpiar').addEventListener('click', () => {
  Object.values(inputs).forEach(input => input.value = "");
});