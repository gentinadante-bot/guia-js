console.log("Guía JavaScript iniciada");

// Elementos del DOM
const mensaje = document.getElementById('mensaje');
const datoInput = document.getElementById('dato');
const dato2Input = document.getElementById('dato2');
const btnEjecutar = document.getElementById('btn');
const btnLimpiar = document.getElementById('btnLimpiar');
const lista = document.getElementById('lista');
const ejercicioSelect = document.getElementById('ejercicioSelect');

let ejercicioActual = 1;
let puntaje24 = 0;
let temporizador;

function mostrarMensaje(texto) {
  mensaje.textContent = texto;
}

function limpiarPantalla() {
  if (temporizador) {
    clearInterval(temporizador);
    temporizador = null;
  }

  mensaje.textContent = "Acá se mostrarán los resultados...";
  datoInput.value = "";
  dato2Input.value = "";
  lista.innerHTML = "";
}

function agregarALista(texto) {
  const li = document.createElement('li');
  li.textContent = texto;
  lista.appendChild(li);
}

// Ejercicio 1: Crear datos de un jugador
function ejercicio1() {
  const nombre = 'Aldo';
  const edad = 20;
  const vida = 95;
  const puntaje = 1500;
  const estaActivo = true;

  mostrarMensaje('Datos del jugador creados');
  lista.innerHTML = '';
  agregarALista(`Nombre: ${nombre}`);
  agregarALista(`Edad: ${edad}`);
  agregarALista(`Vida: ${vida}`);
  agregarALista(`Puntaje: ${puntaje}`);
  agregarALista(`Activo: ${estaActivo}`);
}

// Ejercicio 2: Calcular puntaje final
function ejercicio2() {
  const puntosBase = parseInt(datoInput.value) || 100;
  const bonus = parseInt(dato2Input.value) || 50;
  const penalizacion = 20;
  const puntajeFinal = puntosBase + bonus - penalizacion;

  mostrarMensaje(`Puntaje final: ${puntajeFinal}`);
  lista.innerHTML = '';
  agregarALista(`Puntos base: ${puntosBase}`);
  agregarALista(`Bonus: ${bonus}`);
  agregarALista(`Penalización: ${penalizacion}`);
}

// Ejercicio 3: Convertir texto a número
function ejercicio3() {
  const texto = datoInput.value.trim();
  const numero = Number(texto);

  if (texto === '' || Number.isNaN(numero)) {
    mostrarMensaje('Ingresa un texto numérico en el primer campo');
    return;
  }

  mostrarMensaje(`Resultado: ${numero + 10}`);
  lista.innerHTML = '';
  agregarALista(`Texto original: ${texto}`);
  agregarALista(`Número convertido: ${numero}`);
}

// Ejercicio 4: Validar edad mínima
function ejercicio4() {
  const edad = parseInt(datoInput.value) || 12;
  const puedeJugar = edad >= 13 ? 'Puede jugar' : 'No puede jugar todavía';

  mostrarMensaje(`Edad: ${edad}. ${puedeJugar}`);
}

// Ejercicio 5: Estado del jugador según vida
function ejercicio5() {
  const vida = parseInt(datoInput.value);
  let estado;

  if (isNaN(vida)) {
    mostrarMensaje('Ingresa un valor de vida en el primer campo');
    return;
  }

  if (vida > 70) {
    estado = 'Jugador en buen estado';
  } else if (vida >= 30) {
    estado = 'Jugador herido';
  } else if (vida > 0) {
    estado = 'Jugador en peligro';
  } else {
    estado = 'Game Over';
  }

  mostrarMensaje(`Vida: ${vida}. ${estado}`);
}

// Ejercicio 6: Menú de opciones
function ejercicio6() {
  const opcion = datoInput.value.trim().toLowerCase();
  let respuesta;

  switch (opcion) {
    case 'iniciar':
      respuesta = 'Iniciando partida...';
      break;
    case 'configuracion':
    case 'configuración':
      respuesta = 'Abriendo configuración...';
      break;
    case 'creditos':
      respuesta = 'Mostrando créditos...';
      break;
    case 'salir':
      respuesta = 'Saliendo del juego...';
      break;
    default:
      respuesta = 'Opción desconocida. Usa iniciar, configuracion, creditos o salir.';
  }

  mostrarMensaje(respuesta);
}

// Ejercicio 7: Cuenta regresiva
function ejercicio7() {
  lista.innerHTML = '';
  mostrarMensaje('Cuenta regresiva');

  for (let i = 3; i >= 1; i--) {
    agregarALista(i);
  }
}

// Ejercicio 8: Sumar puntos por rondas
function ejercicio8() {
  let puntajeTotal = 0;
  lista.innerHTML = '';

  for (let ronda = 1; ronda <= 5; ronda++) {
    puntajeTotal += 10;
    agregarALista(`Ronda ${ronda}: +10 puntos → total ${puntajeTotal}`);
  }

  mostrarMensaje(`Puntaje final después de 5 rondas: ${puntajeTotal}`);
}

// Ejercicio 9: Recorrer un inventario
function ejercicio9() {
  const inventario = [
    { nombre: 'Espada', tipo: 'armamento' },
    { nombre: 'Poción', tipo: 'consumible' },
    { nombre: 'Escudo', tipo: 'armamento' },
    { nombre: 'Llave', tipo: 'herramienta' },
    { nombre: 'Mapa', tipo: 'herramienta' }
  ];

  lista.innerHTML = '';
  mostrarMensaje('Inventario creado con 5 objetos');
  agregarALista(`Primer elemento: ${inventario[0].nombre}`);
  agregarALista(`Último elemento: ${inventario[inventario.length - 1].nombre}`);
  agregarALista(`Total de elementos: ${inventario.length}`);
}

// Ejercicio 10: Mostrar todos los objetos del inventario
function ejercicio10() {
  const inventario = [
    { nombre: 'Espada', tipo: 'armamento' },
    { nombre: 'Poción', tipo: 'consumible' },
    { nombre: 'Escudo', tipo: 'armamento' },
    { nombre: 'Llave', tipo: 'herramienta' },
    { nombre: 'Mapa', tipo: 'herramienta' }
  ];

  lista.innerHTML = '';
  mostrarMensaje('Inventario completo:');
  inventario.forEach((item, index) => {
    agregarALista(`${index + 1}. ${item.nombre} (${item.tipo})`);
  });
}

// Ejercicio 11: Agregar y quitar elementos
function ejercicio11() {
  const elementos = [];
  lista.innerHTML = '';

  elementos.push('espada');
  elementos.push('poción');
  elementos.push('escudo');
  agregarALista(`Después de push: ${elementos.join(', ')}`);

  const eliminado = elementos.pop();
  agregarALista(`Pop eliminó: ${eliminado}`);

  const removido = elementos.shift();
  agregarALista(`Shift eliminó: ${removido}`);

  elementos.push('llave');
  agregarALista(`Array final: ${elementos.join(', ')}`);
  mostrarMensaje('Operaciones con push, pop y shift completadas');
}

// Ejercicio 12: Buscar un objeto en el inventario
function ejercicio12() {
  const inventario = ['espada', 'poción', 'escudo', 'llave'];
  const tieneLlave = inventario.includes('llave');

  mostrarMensaje(`¿El inventario contiene 'llave'? ${tieneLlave}`);
  lista.innerHTML = '';
  agregarALista(`Inventario: ${inventario.join(', ')}`);
}

// Ejercicio 13: Crear una función de saludo
function ejercicio13() {
  const nombre = datoInput.value.trim();

  if (!nombre) {
    mostrarMensaje('Ingresa un nombre en el primer campo');
    return;
  }

  mostrarMensaje(`Bienvenido/a, ${nombre}`);
}

// Ejercicio 14: Función para calcular daño
function ejercicio14() {
  const vida = parseInt(datoInput.value) || 100;
  const danio = parseInt(dato2Input.value) || 20;
  const vidaRestante = Math.max(vida - danio, 0);

  mostrarMensaje(`Vida restante: ${vidaRestante}`);
  lista.innerHTML = '';
  agregarALista(`Vida inicial: ${vida}`);
  agregarALista(`Daño recibido: ${danio}`);
}

// Ejercicio 15: Usar arrow functions
function ejercicio15() {
  const a = parseFloat(datoInput.value) || 5;
  const b = parseFloat(dato2Input.value) || 3;
  const sumar = (x, y) => x + y;

  mostrarMensaje(`Resultado de la suma: ${sumar(a, b)}`);
  lista.innerHTML = '';
  agregarALista(`a = ${a}`);
  agregarALista(`b = ${b}`);
}

// Ejercicio 16: Crear un objeto jugador
function ejercicio16() {
  const jugador = {
    nombre: datoInput.value.trim() || 'Aldo',
    vida: 100,
    energia: 80
  };

  mostrarMensaje('Objeto jugador creado');
  lista.innerHTML = '';
  Object.entries(jugador).forEach(([clave, valor]) => {
    agregarALista(`${clave}: ${valor}`);
  });
}

// Ejercicio 17: Modificar propiedades de un objeto
function ejercicio17() {
  const jugador = {
    nombre: 'Aldo',
    experiencia: 0,
    nivel: 1,
    monedas: 50
  };

  jugador.experiencia += 120;
  jugador.nivel = 2;
  jugador.monedas += 30;

  mostrarMensaje('Jugador actualizado');
  lista.innerHTML = '';
  Object.entries(jugador).forEach(([clave, valor]) => {
    agregarALista(`${clave}: ${valor}`);
  });
}

// Ejercicio 18: Array de objetos
function ejercicio18() {
  const personajesInventario = [
    { nombre: 'Kai', vida: 120, tipo: 'guerrero', nivel: 4 },
    { nombre: 'Luna', vida: 100, tipo: 'maga', nivel: 3 },
    { nombre: 'Nina', vida: 90, tipo: 'arquera', nivel: 2 }
  ];

  lista.innerHTML = '';
  mostrarMensaje('Personajes del array:');
  personajesInventario.forEach(personaje => {
    agregarALista(`${personaje.nombre} es un ${personaje.tipo} de nivel ${personaje.nivel} y ${personaje.vida} de vida`);
  });
}

// Ejercicio 19: Filtrar personajes por nivel
function ejercicio19() {
  const personajesFuertes = personajes.filter(personaje => personaje.nivel >= 3);

  lista.innerHTML = '';
  mostrarMensaje('Personajes con nivel mayor o igual a 3:');
  personajesFuertes.forEach(personaje => {
    agregarALista(`${personaje.nombre} - Nivel ${personaje.nivel}`);
  });
}

// Ejercicio 20: Obtener solo los nombres
function ejercicio20() {
  const nombres = personajes.map(personaje => personaje.nombre);

  lista.innerHTML = '';
  mostrarMensaje('Nombres de los personajes:');
  nombres.forEach(nombre => agregarALista(nombre));
}

// Ejercicio 21: Buscar un personaje
function ejercicio21() {
  const personaje = personajes.find(personaje => personaje.nombre === 'Kai');

  if (!personaje) {
    mostrarMensaje('No se encontró al personaje Kai');
    return;
  }

  mostrarMensaje('Personaje encontrado: Kai');
  lista.innerHTML = '';
  Object.entries(personaje).forEach(([clave, valor]) => {
    agregarALista(`${clave}: ${valor}`);
  });
}

// Ejercicio 22: Calcular total de vida
function ejercicio22() {
  const vidaTotal = personajes.reduce((acumulador, personaje) => acumulador + personaje.vida, 0);

  mostrarMensaje(`Vida total de todos los personajes: ${vidaTotal}`);
}

// Ejercicio 23: Mostrar mensaje en pantalla
function ejercicio23() {
  mostrarMensaje('Bienvenido a la guía de JavaScript');
  lista.innerHTML = '';
}

// Ejercicio 24: Botón que suma puntos
function ejercicio24() {
  puntaje24 += 10;
  mostrarMensaje(`Puntaje actual: ${puntaje24}`);
}

// Ejercicio 25: Validar nombre de usuario
function ejercicio25() {
  const nombre = datoInput.value.trim();

  if (!nombre) {
    mostrarMensaje('Ingresá un nombre para continuar');
    return;
  }

  mostrarMensaje(`¡Hola ${nombre}! Bienvenido/a`);
}

// Ejercicio 26: Guardar puntaje en LocalStorage
function ejercicio26() {
  const nombre = datoInput.value.trim() || 'Jugador';
  const puntaje = parseInt(dato2Input.value) || 0;
  const jugador = { nombre, puntaje };

  localStorage.setItem('jugador', JSON.stringify(jugador));
  mostrarMensaje('Jugador guardado en LocalStorage');
  lista.innerHTML = '';
  agregarALista(JSON.stringify(jugador));
}

// Ejercicio 27: Diferencia entre let, const y var
function ejercicio27() {
  lista.innerHTML = '';
  mostrarMensaje('Diferencia entre let, const y var');
  agregarALista('let: variable de bloque, puede reasignarse');
  agregarALista('const: constante de bloque, no puede reasignarse');
  agregarALista('var: variable con scope de función y hoisting diferente');
}

// Ejercicio 28: ¿Qué es el scope?
function ejercicio28() {
  lista.innerHTML = '';
  mostrarMensaje('¿Qué es scope?');
  agregarALista('Scope es el alcance de una variable en el programa.');
  agregarALista('Global: accesible en todo el script.');
  agregarALista('Local/bloque: accesible solo dentro de la función o bloque donde se declaró.');
}

// Ejercicio 29: Diferencia entre array y objeto
function ejercicio29() {
  lista.innerHTML = '';
  mostrarMensaje('Array vs Objeto');
  agregarALista('Array: colección ordenada de valores, se accede por índice.');
  agregarALista('Objeto: conjunto de pares clave-valor, se accede por propiedad.');
  agregarALista('Ejemplo: inventario = ["espada", "poción"]; jugador = {nombre: "Kai", vida: 120};');
}

// Ejercicio 30: Eventos en JavaScript
function ejercicio30() {
  lista.innerHTML = '';
  mostrarMensaje('Eventos en JavaScript');
  agregarALista('Un evento es una acción que ocurre en el navegador, como click o keypress.');
  agregarALista('boton.addEventListener("click", function() { ... });');
  agregarALista('Este código ejecuta la función cuando el usuario hace click en el botón.');
}

function ejecutarEjercicio() {
  if (temporizador) {
    clearInterval(temporizador);
    temporizador = null;
  }

  switch (ejercicioActual) {
    case 1: ejercicio1(); break;
    case 2: ejercicio2(); break;
    case 3: ejercicio3(); break;
    case 4: ejercicio4(); break;
    case 5: ejercicio5(); break;
    case 6: ejercicio6(); break;
    case 7: ejercicio7(); break;
    case 8: ejercicio8(); break;
    case 9: ejercicio9(); break;
    case 10: ejercicio10(); break;
    case 11: ejercicio11(); break;
    case 12: ejercicio12(); break;
    case 13: ejercicio13(); break;
    case 14: ejercicio14(); break;
    case 15: ejercicio15(); break;
    case 16: ejercicio16(); break;
    case 17: ejercicio17(); break;
    case 18: ejercicio18(); break;
    case 19: ejercicio19(); break;
    case 20: ejercicio20(); break;
    case 21: ejercicio21(); break;
    case 22: ejercicio22(); break;
    case 23: ejercicio23(); break;
    case 24: ejercicio24(); break;
    case 25: ejercicio25(); break;
    case 26: ejercicio26(); break;
    case 27: ejercicio27(); break;
    case 28: ejercicio28(); break;
    case 29: ejercicio29(); break;
    case 30: ejercicio30(); break;
    default:
      mostrarMensaje('Ejercicio no implementado');
  }
}

btnEjecutar.addEventListener('click', ejecutarEjercicio);
btnLimpiar.addEventListener('click', limpiarPantalla);
ejercicioSelect.addEventListener('change', function() {
  ejercicioActual = parseInt(this.value, 10);
  limpiarPantalla();
  mostrarMensaje(`Ejercicio ${ejercicioActual} seleccionado`);
});

mostrarMensaje('Ejercicio 1 seleccionado');
