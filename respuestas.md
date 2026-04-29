# Respuestas - Guía JavaScript Módulo #0

## Ejercicios Teóricos

### 1. Variables en JavaScript
**Pregunta:** ¿Cuáles son los tipos de variables en JavaScript y cuál es la diferencia entre var, let y const?

**Respuesta:**
- `var`: Declaración de variable con scope de función. Puede ser redeclarada y reasignada.
- `let`: Declaración de variable con scope de bloque. Puede ser reasignada pero no redeclarada en el mismo scope.
- `const`: Declaración de constante con scope de bloque. No puede ser reasignada ni redeclarada.

### 2. Operadores
**Pregunta:** Explica la diferencia entre operadores de comparación == y ===

**Respuesta:**
- `==` compara valores realizando conversión de tipos (coerción)
- `===` compara valores y tipos sin conversión (estricta)

### 3. Condicionales
**Pregunta:** ¿Cuál es la diferencia entre if-else y switch?

**Respuesta:**
- `if-else`: Estructura condicional flexible para múltiples condiciones
- `switch`: Estructura más eficiente para múltiples casos basados en un solo valor

### 4. Bucles
**Pregunta:** Explica los diferentes tipos de bucles en JavaScript

**Respuesta:**
- `for`: Bucle con contador definido
- `while`: Bucle que se ejecuta mientras una condición sea verdadera
- `do-while`: Similar a while pero se ejecuta al menos una vez
- `for-of`: Para iterar sobre elementos de arrays/strings
- `for-in`: Para iterar sobre propiedades de objetos

### 5. Arrays
**Pregunta:** ¿Qué métodos de array conoces y cuál es su función?

**Respuesta:**
- `push()`: Agrega elemento al final
- `pop()`: Remueve elemento del final
- `shift()`: Remueve elemento del inicio
- `unshift()`: Agrega elemento al inicio
- `splice()`: Agrega/remueve elementos en posición específica
- `slice()`: Crea una copia superficial de parte del array
- `forEach()`: Ejecuta función para cada elemento
- `map()`: Crea nuevo array con resultados de función
- `filter()`: Crea nuevo array con elementos que pasan la condición
- `find()`: Encuentra primer elemento que cumple condición

### 6. Objetos
**Pregunta:** ¿Cómo se accede a las propiedades de un objeto?

**Respuesta:**
- Notación de punto: `objeto.propiedad`
- Notación de corchetes: `objeto['propiedad']`

### 7. Funciones
**Pregunta:** Diferencia entre function declaration y function expression

**Respuesta:**
- Function declaration: `function nombre() {}` - puede ser llamada antes de su declaración (hoisting)
- Function expression: `const nombre = function() {}` - debe declararse antes de usarse

### 8. DOM
**Pregunta:** ¿Qué es el DOM y cómo se manipula?

**Respuesta:**
DOM (Document Object Model) es la representación estructurada de un documento HTML.
Se manipula mediante métodos como:
- `getElementById()`
- `getElementsByClassName()`
- `querySelector()`
- `createElement()`
- `appendChild()`

### 9. Eventos
**Pregunta:** ¿Cómo se manejan los eventos en JavaScript?

**Respuesta:**
- Método addEventListener: `elemento.addEventListener('click', funcion)`
- Propiedad de evento: `elemento.onclick = funcion`

### 10. LocalStorage
**Pregunta:** ¿Cuál es la diferencia entre LocalStorage y SessionStorage?

**Respuesta:**
- LocalStorage: Persiste hasta que se borre manualmente
- SessionStorage: Se borra al cerrar la pestaña/ventana

### 11. JSON
**Pregunta:** ¿Qué significa JSON y para qué se usa?

**Respuesta:**
JSON (JavaScript Object Notation) es un formato de texto para almacenar y transmitir datos.
Se usa para:
- Intercambio de datos entre cliente y servidor
- Almacenamiento de configuración
- Serialización de objetos

### 12. Validaciones
**Pregunta:** ¿Por qué es importante validar datos en JavaScript?

**Respuesta:**
- Prevenir errores en tiempo de ejecución
- Mejorar la experiencia del usuario
- Proteger contra datos maliciosos
- Asegurar integridad de datos

## Ejercicios Prácticos Resueltos

Los ejercicios prácticos están implementados en `main.js`. Para probarlos:

1. Abre `index.html` en un navegador
2. Modifica la variable `ejercicioActual` en `main.js` para seleccionar el ejercicio
3. Ingresa datos en los campos de input según corresponda
4. Presiona el botón "Ejecutar"

### Ejercicio 1: Variables y operadores básicos
- Toma dos números de los inputs
- Realiza operaciones aritméticas básicas
- Muestra resultados en el mensaje

### Ejercicio 2: Condicionales
- Compara dos números
- Muestra cuál es mayor o si son iguales

### Ejercicio 3: Bucles
- Genera números pares hasta un límite
- Muestra la lista en el elemento #lista

### Ejercicio 4: Arrays
- Muestra todos los personajes del array `personajes`
- Utiliza forEach para iterar

### Ejercicio 5: Objetos
- Busca un personaje por nombre
- Utiliza el método find() de arrays

### Ejercicio 6: Funciones
- Calcula el promedio de una lista de números
- Utiliza función auxiliar `calcularPromedio`

### Ejercicio 7: DOM
- Cambia el color de fondo del body
- Manipula estilos CSS mediante JavaScript

### Ejercicio 8: Eventos
- Cuenta los clics en el botón
- Utiliza variable global para mantener el contador

### Ejercicio 9: LocalStorage
- Guarda pares clave-valor en LocalStorage
- Utiliza setItem()

### Ejercicio 10: LocalStorage
- Recupera valores de LocalStorage
- Utiliza getItem()

### Ejercicio 11: JSON
- Convierte un objeto a string JSON
- Utiliza JSON.stringify()

### Ejercicio 13: Validaciones
- Valida formato de email usando expresiones regulares
- Utiliza función auxiliar `validarEmail()`

### Ejercicio 14: Arrays - Filtrar
- Filtra personajes por tipo usando `filter()`
- Muestra resultados en lista

### Ejercicio 15: Objetos - Modificar
- Modifica propiedades de objetos existentes
- Busca personaje por nombre y actualiza su vida

### Ejercicio 16: Funciones - Callback
- Utiliza función de orden superior con callback
- Duplica cada número del array usando `map()`

### Ejercicio 17: DOM - Elementos dinámicos
- Crea elementos HTML dinámicamente
- Agrega múltiples elementos al DOM

### Ejercicio 18: Eventos - Temporizador
- Implementa temporizador usando `setInterval`
- Cuenta regresiva con actualización en tiempo real

## Ejercicios Avanzados (19-30)

### Ejercicio 19: Promises y Async/Await
**Pregunta:** ¿Qué es una Promise en JavaScript y cómo se usa async/await?

**Respuesta:**
Una Promise representa un valor que puede estar disponible ahora, en el futuro o nunca. Async/await es una sintaxis más legible para trabajar con Promises. Una Promise puede estar en estados: pendiente (pending), cumplida (fulfilled) o rechazada (rejected).

### Ejercicio 20: Fetch API
**Pregunta:** ¿Cómo se realiza una petición HTTP en JavaScript moderno?

**Respuesta:**
Se utiliza la función fetch() que devuelve una Promise. La sintaxis básica es:
```javascript
fetch(url)
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(error => console.error(error));
```

### Ejercicio 21: Error Handling
**Pregunta:** ¿Cuáles son los tipos de errores en JavaScript y cómo manejarlos?

**Respuesta:**
- `TypeError`: Operación con tipo incorrecto
- `ReferenceError`: Referencia a variable no definida
- `RangeError`: Valor fuera de rango válido
- `SyntaxError`: Error de sintaxis
Se manejan con try/catch/finally blocks.

### Ejercicio 22: Classes
**Pregunta:** ¿Cómo se define una clase en JavaScript moderno?

**Respuesta:**
```javascript
class MiClase {
  constructor(parametro) {
    this.propiedad = parametro;
  }
  
  metodo() {
    return this.propiedad;
  }
}
```

### Ejercicio 23: Regular Expressions
**Pregunta:** ¿Para qué se usan las expresiones regulares?

**Respuesta:**
Para buscar, validar y manipular texto. Patrones comunes:
- `\d`: dígitos
- `\w`: caracteres de palabra
- `+`: uno o más
- `*`: cero o más
- `?`: cero o uno

### Ejercicio 24: Date Manipulation
**Pregunta:** ¿Cómo se manipulan fechas en JavaScript?

**Respuesta:**
- `new Date()`: fecha actual
- `getDate()`, `setDate()`: día del mes
- `getMonth()`, `setMonth()`: mes (0-11)
- `getFullYear()`, `setFullYear()`: año
- `toLocaleDateString()`: formato local

### Ejercicio 25: Math Operations
**Pregunta:** ¿Qué funciones matemáticas proporciona el objeto Math?

**Respuesta:**
- `Math.PI`: número pi
- `Math.sqrt(x)`: raíz cuadrada
- `Math.pow(x, y)`: potencia
- `Math.round(x)`: redondeo
- `Math.random()`: número aleatorio 0-1
- `Math.max()`, `Math.min()`: máximo/mínimo

### Ejercicio 26: Array Methods Avanzados
**Pregunta:** ¿Cuál es la diferencia entre map, filter y reduce?

**Respuesta:**
- `map()`: transforma cada elemento, devuelve nuevo array
- `filter()`: filtra elementos según condición
- `reduce()`: reduce array a un solo valor acumulando

### Ejercicio 27: Object Methods
**Pregunta:** ¿Qué métodos tiene Object para manipular objetos?

**Respuesta:**
- `Object.keys(obj)`: array de propiedades
- `Object.values(obj)`: array de valores
- `Object.entries(obj)`: array de [clave, valor]
- `Object.assign(target, source)`: copia propiedades
- `Object.freeze(obj)`: congela objeto

### Ejercicio 28: Event Delegation
**Pregunta:** ¿Qué es la delegación de eventos y por qué es útil?

**Respuesta:**
Es una técnica donde se coloca un event listener en un elemento padre para manejar eventos de elementos hijos. Es útil porque:
- Reduce número de event listeners
- Maneja elementos creados dinámicamente
- Mejora rendimiento

### Ejercicio 29: Form Validation
**Pregunta:** ¿Cuáles son las mejores prácticas para validar formularios?

**Respuesta:**
- Validación en tiempo real
- Mensajes de error claros
- Validación tanto del lado cliente como servidor
- Usar expresiones regulares para formatos
- Sanitización de datos

### Ejercicio 30: Data Manipulation
**Pregunta:** ¿Cómo se manipulan datos en arrays de objetos?

**Respuesta:**
- Filtrar: `filter()`
- Ordenar: `sort()`
- Transformar: `map()`
- Agregar: `reduce()`
- Buscar: `find()`, `findIndex()`

## Ejercicios Prácticos Resueltos (19-30)

### Ejercicio 19: Promises - Simulación de operación asíncrona
- Crea una Promise que se resuelve o rechaza después de un tiempo
- Usa async/await para manejar la Promise
- Incluye manejo de errores

### Ejercicio 20: Fetch API - Simulación de petición HTTP
- Realiza una petición a una API externa
- Maneja respuesta JSON
- Incluye manejo de errores de red

### Ejercicio 21: Error Handling - Manejo avanzado de errores
- Crea función que lanza diferentes tipos de errores
- Usa try/catch con instanceof para diferentes tipos
- Muestra mensajes específicos por tipo de error

### Ejercicio 22: Classes - Programación orientada a objetos
- Define clase Personaje con constructor y métodos
- Implementa acciones: atacar, descansar, subir nivel
- Crea instancia y ejecuta métodos

### Ejercicio 23: Regular Expressions - Validaciones avanzadas
- Crea función que valida texto con regex
- Incluye ejemplos de patrones comunes
- Valida teléfono, email, fecha, etc.

### Ejercicio 24: Date - Manipulación de fechas
- Operaciones: mostrar fecha actual, sumar/restar días
- Formatos: ISO, local, timestamp
- Manipulación de componentes de fecha

### Ejercicio 25: Math - Operaciones matemáticas avanzadas
- Funciones: raíz cuadrada, potencia, redondeo
- Números aleatorios en rango
- Funciones trigonométricas

### Ejercicio 26: Array Methods Avanzados
- `reduce()`: suma, producto, estadísticas
- `some()`/`every()`: validaciones condicionales
- `Math.max()`/`Math.min()` con spread operator

### Ejercicio 27: Object Methods - Métodos avanzados de objetos
- `Object.keys()`, `Object.values()`, `Object.entries()`
- `Object.assign()` para combinar objetos
- `Object.freeze()` para objetos inmutables

### Ejercicio 28: Event Delegation - Delegación de eventos
- Crea lista de elementos dinámicamente
- Un solo event listener en el contenedor
- Maneja clics en elementos hijos

### Ejercicio 29: Form Validation - Validación completa
- Valida email, teléfono, edad, nombre
- Usa expresiones regulares
- Muestra errores específicos

### Ejercicio 30: Data Manipulation - Manipulación avanzada
- Filtrar personajes por vida
- Ordenar por nivel
- Calcular estadísticas con reduce
- Agrupar por tipo