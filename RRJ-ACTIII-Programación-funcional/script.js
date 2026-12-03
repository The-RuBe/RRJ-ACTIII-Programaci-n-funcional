class Atleta {
    constructor(dorsal, nombre, apellidos, categoria, especialidad, edad, mejor_marca) {
        this.dorsal = dorsal;
        this.nombre = nombre;
        this.apellidos = apellidos;
        this.categoria = categoria;
        this.especialidad = especialidad;
        this.edad = edad;
        this.mejor_marca = mejor_marca;
    }
}

const a1 = new Atleta(1, "Rubén", "Roldán", "Sub-20", "100 metros", 20, 14.55);
const a2 = new Atleta(2, "Mario", "García", "Senior", "100 metros", 22, 10.65);
const a3 = new Atleta(3, "Abraham", "Teba", "Máster", "400 metros", 25, 15.55);
const a4 = new Atleta(4, "Miguel", "Díaz", "Sub-18", "100 metros", 19, 10.55);
const a5 = new Atleta(5, "Rubén", "Salguero", "Sub-20", "1500 metros", 20, 120.55);

// A. Inicializar página: Al abrir la página web, el programa deberá inicializar
// automáticamente un array con, al menos, 10 atletas de ejemplo y mostrar todos
// sus datos en la tabla.
let atletas = [a1, a2, a3, a4, a5, a1];

// C. Mostrar todos los atletas: Se incorporará un botón que permita recuperar el
// listado completo de atletas, independientemente de los filtros aplicados
// anteriormente.
function mostrar_atletas(atletas) {
    const cuerpotabla = document.getElementById("cuerpo-tabla-atletas");
    vaciar_tabla();
    atletas.forEach(atletas => {
        const tr = document.createElement("tr");
        cuerpotabla.appendChild(tr);
        Object.values(atletas).forEach(datos => {
            const td = document.createElement("td");
            td.textContent = datos;
            cuerpotabla.appendChild(td);
        })
    });
    atletas_disponibles(atletas);
}

mostrar_atletas(atletas);

function vaciar_tabla() {
    const cuerpotabla = document.getElementById("cuerpo-tabla-atletas");
    cuerpotabla.textContent = "";
}

// B. Buscar atletas por categoría: Al pulsar el botón correspondiente, se solicitará
// mediante prompt() una categoría y se mostrarán únicamente los atletas que
// pertenezcan a ella.
function filtrar_atletas(atletas) {
    let categoria = document.getElementById("input-busqueda").value;
    const filtro = atletas.filter(atleta => atleta.categoria.trim().toUpperCase().includes(categoria.toUpperCase()));
    mostrar_atletas(filtro);
    if (filtro.length == 0) {
        sin_datos();
    }
}

function sin_datos() {
    vaciar_tabla();
    const cuerpo_tabla = document.getElementById("cuerpo-tabla-atletas");
    const span = document.createElement("span");
    span.classList.add("mensaje-vacio");
    span.textContent = "No hay datos";
    cuerpo_tabla.appendChild(span);
}

// D. Calcular estadísticas del club: Se deberán mostrar los siguientes datos
// estadísticos: La edad media de todos los atletas. El atleta con mayor edad. El
// atleta con menor edad.
function mostrar_estadisticas(atletas) {
    let totalEdades = atletas.map(atleta => atleta.edad).reduce((edad, acum) => acum + edad);
    const ordenEdad = atletas.slice().sort((a1, a2) => a2.edad - a1.edad);
    let mensaje = `La edad media de los atletas es ${totalEdades/atletas.length}, el atleta más mayor es ${ordenEdad[0].nombre} que tiene ${ordenEdad[0].edad} años, y el atleta más pequeño es ${ordenEdad[ordenEdad.length-1].nombre} que tiene ${ordenEdad[ordenEdad.length-1].edad}`;
    let msgEstadisticas = document.getElementById("msg-estadisticas");
    msgEstadisticas.textContent = mensaje;
}

// E. Incorporar un nuevo atleta: Mediante un botón, se solicitarán todos los datos
// necesarios para registrar un nuevo atleta. Una vez introducidos, se añadirá al
// array y se actualizará automáticamente la tabla. Se deberá comprobar que el
// dorsal no esté ya asignado a otro atleta.
function inscribir_atleta(atletas) {
    let dorsal = parseInt(window.prompt("Introduce el dorsal: "));
    let nombre = window.prompt("Introduce el nombre: ");
    let apellidos = window.prompt("Introduce los apellidos: ");
    let categoria = window.prompt("Introduce la categoria: ");
    let especialidad = window.prompt("Introduce la especialidad: ");
    let edad = parseInt(window.prompt("Introduce la edad: "));
    let mejor_marca = parseFloat(window.prompt("Introduce su mejor marca (en segundos): "));

    let atletaNuevo = new Atleta(dorsal, nombre, apellidos, categoria, especialidad, edad, mejor_marca);
    atletas.push(atletaNuevo);
    mostrar_atletas(atletas);
}

// F. Dar de baja a un atleta: Se solicitará mediante prompt() el dorsal del atleta que
// se desea eliminar. Si existe, se eliminará del array y se actualizará la tabla. Si no
// existe, se mostrará un mensaje informativo.
function dar_de_baja(atletas) {
    let dorsal = window.prompt("Introduce el dorsal: ");
    dorsal = atletas.findIndex(atleta => atleta.dorsal == dorsal);
    atletas.splice(dorsal, 1);
    mostrar_atletas(atletas);
}

// G. Ordenar los atletas: La tabla permitirá ordenar los registros haciendo clic sobre el
// encabezado de la columna nombre. El orden será exclusivamente ascendente y
// dicho orden desaparecerá al pulsar “Mostrar todos los datos”.
function ordenar_por_nombre(atletas) {
    const atletasOrdenados = atletas.slice().sort((a1, a2) => a1.nombre.localeCompare(a2.nombre));
    mostrar_atletas(atletasOrdenados);
}

// H. Mostrar información del listado: Debajo de la tabla aparecerá un contador con
// el siguiente formato: "Se muestran n de x atletas registrados". El primer valor
// indicará el número de atletas visibles en ese momento y el segundo el número
// total de atletas registrados.
function atletas_disponibles(array) {
    const atletasTotales = document.getElementById("atletas-totales");
    const total = document.getElementById("total");
    total.textContent = `Se muestran ${array.length} de ${atletas.length} atletas registrados`;
    atletasTotales.appendChild(total);
}

// I. Mejorar las marcas personales: Se añadirá un botón que permita mejorar las
// marcas personales de los atletas. Al pulsarlo, se solicitará mediante prompt() un
// porcentaje de mejora que se aplicará a todas las marcas numéricas del listado. Se
// tendrá en cuenta que, en las pruebas de atletismo medidas en tiempo, una mejora
// implica reducir el tiempo registrado.
function mejor_marca(atletas) {
    let cambio = "";
    do {
        cambio = parseFloat(window.prompt("¿Que porcentaje de mejora han tenido? (Introduce un valor válido)"));
    } while (cambio > 100 || cambio < 0 || isNaN(cambio));
    atletas.forEach(atletas => atletas.mejor_marca = atletas.mejor_marca - (cambio * (atletas.mejor_marca / 100)));
    mostrar_atletas(atletas);
}

// J. Detectar atletas duplicados: Se incorporará un botón que permita detectar y
// eliminar posibles registros duplicados. Se considerará que dos atletas están
// duplicados cuando tengan el mismo dorsal. En caso de encontrar duplicados, se
// conservará únicamente uno de los registros.
function eliminar_duplicados(array) {
    const atletas_no_duplicados = new Set();
    array.forEach(atleta => atletas_no_duplicados.add(atleta));
    atletas = [...atletas_no_duplicados];
    mostrar_atletas(atletas);
}

// K. Vaciar el registro de atletas: Se añadirá un botón que permita eliminar todos los
// atletas del array y dejar la tabla completamente vacía. Antes de realizar esta
// operación, se solicitará confirmación al usuario.
function borrar_tabla(atletas) {
    if(atletas.length > 0) {
        const confirmacion = window.confirm("¿Estás seguro que quieres eliminar los datos?");
        if (confirmacion) {
            atletas.splice(0, atletas.length);
            mostrar_atletas(atletas);
        }
    } else {
        window.alert("La lista ya estaba vacía.");
    }
}