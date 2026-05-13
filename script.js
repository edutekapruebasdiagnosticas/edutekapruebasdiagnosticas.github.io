const preguntas = [
  {
    enunciado: "¿Cuál es la principal característica del ecosistema de manglar que lo diferencia de otros ecosistemas costeros?",
    opciones: [
      "Agua dulce de ríos interiores",
      "Transición entre tierra y mar (agua salobre)",
      "Climas templados del norte",
      "Raíces que no soportan el agua"
    ],
    correcta: 1,
    imagen: "img/mangrove.png",
    retroOK: "¡Correcto! El manglar mezcla agua dulce y salada, creando un hogar único.",
    retroMAL: "Los manglares crecen en la transición entre la tierra y el mar, donde se mezcla agua dulce y salada (salobre)."
  },
  {
    enunciado: "¿Qué tipo de raíces especiales desarrollan los mangles para respirar en el lodo sin oxígeno?",
    opciones: [
      "Raíces que almacenan papa",
      "Raíces que trepan por otros árboles",
      "Neumatóforos (raíces como tubos de esnórquel)",
      "Raíces muy profundas"
    ],
    correcta: 2,
    imagen: "img/mangrove.png",
    retroOK: "¡Muy bien! Los neumatóforos son como tubitos de esnórquel que salen del barro para respirar.",
    retroMAL: "La respuesta es neumatóforos: raíces que salen del lodo hacia el aire para poder captar oxígeno."
  },
  {
    enunciado: "¿Cuál de estos NO es un beneficio que nos da el manglar?",
    opciones: [
      "Protección contra huracanes",
      "Captura de carbono",
      "Purificar suelos de minas en montañas altas",
      "Criadero natural de peces y cangrejos"
    ],
    correcta: 2,
    imagen: "img/mangrove.png",
    retroOK: "¡Correcto! Los manglares están en las costas bajas, no en montañas altas.",
    retroMAL: "Los manglares están en la costa, por lo que no pueden purificar suelos de minas en las altas montañas."
  },
  {
    enunciado: "¿Cuál es el mayor peligro causado por humanos para los manglares en Colombia?",
    opciones: [
      "Muchos caimanes",
      "Tala para granjas de camarones y ciudades",
      "Volcanes submarinos",
      "Corrientes del océano"
    ],
    correcta: 1,
    imagen: "img/mangrove.png",
    retroOK: "¡Excelente! La deforestación para granjas camaroneras y ciudades es su mayor amenaza.",
    retroMAL: "La principal amenaza es la tala para hacer estanques de cría de camarones y construir ciudades."
  },
  {
    enunciado: "¿Por qué se dice que el manglar es un 'ingeniero' de la naturaleza?",
    opciones: [
      "Tiene la madera más dura",
      "Crea lluvia constante",
      "Sus raíces forman suelo nuevo y un hogar para animales",
      "Produce medicinas mágicas"
    ],
    correcta: 2,
    imagen: "img/mangrove.png",
    retroOK: "¡Perfecto! Sus raíces atrapan tierra, construyen suelo y dan hogar a muchísimas especies.",
    retroMAL: "El manglar es ingeniero porque sus raíces atrapan tierra, creando un hogar increíble para muchos animales."
  }
];

let preguntaActual = 0;
let respuestaSeleccionada = null;
let respuestasUsuario = [];
let correctas = 0;

function inicializar() {
  preguntaActual = 0;
  respuestaSeleccionada = null;
  respuestasUsuario = [];
  correctas = 0;
  document.getElementById('resultados').style.display = 'none';
  document.getElementById('quiz').style.display = 'block';
  mostrarPregunta();
}

function mostrarPregunta() {
  const p = preguntas[preguntaActual];
  
  // Actualizar imagen
  document.getElementById('imagenPregunta').src = p.imagen;
  
  // Actualizar textos
  document.getElementById('numPregunta').textContent = `Pregunta ${preguntaActual + 1} de ${preguntas.length}`;
  document.getElementById('enunciado').textContent = p.enunciado;
  document.getElementById('puntajeActual').textContent = correctas;
  
  // Ocultar retroalimentación
  const retro = document.getElementById('retroalimentacion');
  retro.style.display = 'none';
  retro.className = 'retroalimentacion';

  // Botones
  document.getElementById('btnConfirmar').style.display = 'block';
  document.getElementById('btnConfirmar').disabled = true;
  document.getElementById('btnSiguiente').style.display = 'none';

  respuestaSeleccionada = null;

  // Generar opciones
  const cont = document.getElementById('opciones');
  cont.innerHTML = '';

  p.opciones.forEach((op, i) => {
    const div = document.createElement('div');
    div.className = 'opcion';
    div.textContent = op;
    div.addEventListener('click', () => seleccionarOpcion(i));
    cont.appendChild(div);
  });
}

function seleccionarOpcion(index) {
  const opciones = document.querySelectorAll('.opcion');
  opciones.forEach(o => o.classList.remove('seleccionada'));
  opciones[index].classList.add('seleccionada');
  respuestaSeleccionada = index;
  document.getElementById('btnConfirmar').disabled = false;
}

function confirmarRespuesta() {
  if (respuestaSeleccionada === null) return;

  const p = preguntas[preguntaActual];
  const esCorrecta = respuestaSeleccionada === p.correcta;
  const opciones = document.querySelectorAll('.opcion');

  // Bloquear opciones
  opciones.forEach((o) => {
    o.classList.add('bloqueada');
    o.style.cursor = 'default';
    o.style.pointerEvents = 'none';
  });

  if (esCorrecta) {
    opciones[respuestaSeleccionada].classList.remove('seleccionada');
    opciones[respuestaSeleccionada].classList.add('correcta');
    correctas++;
  } else {
    opciones[respuestaSeleccionada].classList.remove('seleccionada');
    opciones[respuestaSeleccionada].classList.add('incorrecta');
    opciones[p.correcta].classList.add('mostrar-correcta');
  }

  // Mostrar retroalimentación
  const retro = document.getElementById('retroalimentacion');
  retro.className = `retroalimentacion ${esCorrecta ? 'correcta' : 'incorrecta'}`;
  retro.textContent = esCorrecta ? p.retroOK : p.retroMAL;
  retro.style.display = 'block';

  respuestasUsuario.push({ seleccionada: respuestaSeleccionada, correcta: esCorrecta });

  document.getElementById('btnConfirmar').style.display = 'none';
  const btnSig = document.getElementById('btnSiguiente');
  btnSig.style.display = 'block';
  btnSig.textContent = (preguntaActual < preguntas.length - 1) ? 'Siguiente Pregunta' : 'Ver Resultados';

  document.getElementById('puntajeActual').textContent = correctas;
}

function siguientePregunta() {
  preguntaActual++;
  if (preguntaActual >= preguntas.length) {
    mostrarResultados();
  } else {
    mostrarPregunta();
  }
}

function mostrarResultados() {
  document.getElementById('quiz').style.display = 'none';
  const res = document.getElementById('resultados');
  res.style.display = 'block';

  document.getElementById('numCorrectas').textContent = correctas;
  document.getElementById('totalPreguntas').textContent = `de ${preguntas.length}`;

  const titulos = ['¡Ups!', '¡Buen intento!', '¡Vas bien!', '¡Muy bien!', '¡Excelente!', '¡Genial!'];
  const mensajes = [
    'No te rindas, repasa y vuelve a intentar.',
    'Tienes algunas bases. ¡Puedes mejorar!',
    '¡Estás aprendiendo! Sigue así.',
    '¡Muy buen puntaje! Conoces los manglares.',
    '¡Casi perfecto! Eres un experto.',
    '¡Perfecto! Dominas todo sobre el manglar.'
  ];
  document.getElementById('tituloResultado').textContent = titulos[correctas];
  document.getElementById('mensajeResultado').textContent = mensajes[correctas];

  const cont = document.getElementById('resumenRespuestas');
  cont.innerHTML = '';

  respuestasUsuario.forEach((r, i) => {
    const p = preguntas[i];
    const div = document.createElement('div');
    div.className = `resumen-item ${r.correcta ? 'ok' : 'mal'}`;
    
    div.innerHTML = `
      <div class="resumen-pregunta">${i + 1}. ${p.enunciado}</div>
      <div class="resumen-respuesta">
        ${r.correcta 
          ? `✅ ${p.opciones[r.seleccionada]}` 
          : `❌ Tu respuesta: ${p.opciones[r.seleccionada]} <br> ✅ Correcta: ${p.opciones[p.correcta]}`
        }
      </div>
    `;
    cont.appendChild(div);
  });
}

document.addEventListener('DOMContentLoaded', inicializar);
