const recursosIniciales = [
    {
        id: 1,
        titulo: "Derivada de una función",
        subtitulo: "Explicación paso a paso",
        materia: "Análisis Matemático I",
        tema: "Derivadas",
        unidad: "U1",
        autor: "C. Benítez",
        rating: 4.8,
        votos: 24,
        reciente: 3,
        pasoAPaso: true,
        propio: false,
        paginas: [
            {
                encabezado: "ANÁLISIS I / UNIDAD 1",
                titulo: "Derivadas",
                texto: "La derivada describe cómo cambia una función en un punto.",
                formula: "f'(x) = lim [f(x + h) - f(x)] / h",
                pasos: ["1. Identifica la función: f(x) = x²", "2. Aplica la regla: f'(x) = 2x"]
            },
            {
                encabezado: "ANÁLISIS I / UNIDAD 1",
                titulo: "Derivada de una potencia",
                texto: "Para derivar x elevado a n, baja el exponente multiplicando y réstale 1.",
                formula: "d/dx (xⁿ) = n · xⁿ⁻¹",
                pasos: ["1. Ejemplo: f(x) = x³", "2. Resultado: f'(x) = 3x²"]
            }
        ],
        comentarios: [
            { autor: "Carlos", hace: "Hace 2 h", texto: "¡Muy claro el paso a paso! Ahora entiendo cómo aplicar la regla de la potencia." },
            { autor: "Pedro", hace: "Hace 1 h", texto: "En el ejemplo con x³ el exponente pasa multiplicando adelante." }
        ]
    },
    {
        id: 2,
        titulo: "Reglas de derivación",
        subtitulo: "Explicación paso a paso",
        materia: "Análisis Matemático I",
        tema: "Derivadas",
        unidad: "U1",
        autor: "M. Acosta",
        rating: 4.6,
        votos: 18,
        reciente: 4,
        pasoAPaso: true,
        propio: false,
        paginas: [
            {
                encabezado: "ANÁLISIS I / UNIDAD 1",
                titulo: "Producto y Cociente",
                texto: "Fórmulas resumidas para derivar productos y divisiones de funciones.",
                formula: "(u · v)' = u'·v + u·v'",
                pasos: ["1. Identifica u(x) y v(x)", "2. Deriva cada factor por separado."]
            }
        ],
        comentarios: [
            { autor: "Diego V.", hace: "Hace 1 d", texto: "Excelente resumen para tener a mano." }
        ]
    },
    {
        id: 3,
        titulo: "Regla de la cadena - Ejercicios resueltos",
        subtitulo: "Explicación paso a paso",
        materia: "Análisis Matemático I",
        tema: "Derivadas",
        unidad: "U2",
        autor: "R. Duarte",
        rating: 5.0,
        votos: 42,
        reciente: 1,
        pasoAPaso: true,
        propio: false,
        paginas: [
            {
                encabezado: "ANÁLISIS I / UNIDAD 2",
                titulo: "Derivadas de funciones compuestas",
                texto: "Se deriva la función exterior y se multiplica por la derivada interior.",
                formula: "[f(g(x))]' = f'(g(x)) · g'(x)",
                pasos: ["1. Identifica la función externa e interna", "2. Aplica la regla en cadena paso a paso."]
            }
        ],
        comentarios: []
    },
    {
        id: 4,
        titulo: "Integrales inmediatas y por sustitución",
        subtitulo: "Explicación paso a paso",
        materia: "Análisis Matemático I",
        tema: "Integrales",
        unidad: "U3",
        autor: "L. Gómez",
        rating: 4.7,
        votos: 19,
        reciente: 2,
        pasoAPaso: true,
        propio: false,
        paginas: [
            {
                encabezado: "ANÁLISIS I / UNIDAD 3",
                titulo: "Cambio de variable",
                texto: "Sustituye una parte del integrando por u para simplificar la integral.",
                formula: "∫ f(g(x))·g'(x) dx = ∫ f(u) du",
                pasos: ["1. Elige u = g(x)", "2. Calcula du = g'(x) dx y reemplaza."]
            }
        ],
        comentarios: []
    },
    {
        id: 5,
        titulo: "Matrices y operaciones elementales",
        subtitulo: "Explicación paso a paso",
        materia: "Álgebra Lineal",
        tema: "Matrices",
        unidad: "U2",
        autor: "S. Fernández",
        rating: 4.6,
        votos: 18,
        reciente: 2,
        pasoAPaso: true,
        propio: false,
        paginas: [
            {
                encabezado: "ÁLGEBRA LINEAL / UNIDAD 2",
                titulo: "Eliminación Gaussiana",
                texto: "Reducción de una matriz aumentada a forma escalonada por filas.",
                formula: "F₂ ← F₂ - 2·F₁",
                pasos: ["1. Ubica el pivote en la primera fila", "2. Genera ceros debajo del pivote."]
            }
        ],
        comentarios: [
            { autor: "Nati P.", hace: "Hace 3 h", texto: "Muy claro para entender Gauss-Jordan." }
        ]
    },
    {
        id: 6,
        titulo: "Determinantes por Laplace y Chío",
        subtitulo: "Explicación paso a paso",
        materia: "Álgebra Lineal",
        tema: "Determinantes",
        unidad: "U3",
        autor: "A. Benítez",
        rating: 4.9,
        votos: 27,
        reciente: 1,
        pasoAPaso: true,
        propio: false,
        paginas: [
            {
                encabezado: "ÁLGEBRA LINEAL / UNIDAD 3",
                titulo: "Desarrollo por cofactores",
                texto: "Elige la fila o columna con mayor cantidad de ceros para reducir cálculos.",
                formula: "det(A) = Σ aᵢⱼ · Cᵢⱼ",
                pasos: ["1. Selecciona la fila con más ceros", "2. Multiplica cada elemento por su cofactor."]
            }
        ],
        comentarios: []
    },
    {
        id: 7,
        titulo: "Leyes de Newton y Diagrama de Cuerpo Libre",
        subtitulo: "Explicación paso a paso",
        materia: "Física I",
        tema: "Dinámica",
        unidad: "U1",
        autor: "J. Vera",
        rating: 4.7,
        votos: 15,
        reciente: 1,
        pasoAPaso: true,
        propio: false,
        paginas: [
            {
                encabezado: "FÍSICA I / UNIDAD 1",
                titulo: "Equilibrio y aceleración",
                texto: "Descomposición de fuerzas en ejes cartesianos x e y.",
                formula: "ΣFx = m · ax   |   ΣFy = m · ay",
                pasos: ["1. Dibuja todas las fuerzas aplicadas al cuerpo", "2. Plantea las ecuaciones por eje."]
            }
        ],
        comentarios: []
    }
];

const temasPorMateria = {
    "Análisis Matemático I": ["Derivadas", "Integrales", "Ecuaciones"],
    "Álgebra Lineal": ["Matrices", "Determinantes", "Vectores"],
    "Física I": ["Dinámica", "Cinemática", "Energía"]
};

let recursosData = JSON.parse(localStorage.getItem("eduspace_recursos_v2")) || recursosIniciales;
let guardadosIds = JSON.parse(localStorage.getItem("eduspace_guardados_v2")) || [1, 5];
let temaChipActivo = null;
let ordenActual = "valorados";
let recursoActual = null;
let paginaActual = 0;
let estrellaSeleccionada = 0;
let tabRecursosActual = "guardados";

function mostrarError(msg) {
    const el = document.getElementById("toast-error");
    el.textContent = msg;
    el.style.display = "block";
    setTimeout(() => { el.style.display = "none"; }, 3500);
}

function actualizarTopbar(esSubvista, volverA = "buscar") {
    const izq = document.getElementById("topbar-izq");
    const der = document.getElementById("topbar-der");
    if (esSubvista) {
        izq.innerHTML = `<button type="button" class="btn-volver" onclick="irTab('${volverA}')">← Volver</button>`;
        der.textContent = "EduSpace";
    } else {
        izq.innerHTML = `<span class="brand">EduSpace</span>`;
        der.textContent = "Demo funcional";
    }
}

function irTab(tab) {
    document.querySelectorAll(".vista").forEach(v => v.classList.remove("activa"));
    document.querySelectorAll(".nav-btn").forEach(b => b.classList.remove("activo"));
    document.getElementById("vista-" + tab).classList.add("activa");
    const navBtn = document.getElementById("nav-" + tab);
    if (navBtn) navBtn.classList.add("activo");
    actualizarTopbar(false);

    if (tab === "buscar") renderizarResultados();
    if (tab === "recursos") renderizarMisRecursos();
}

/* LÓGICA DEL BUSCADOR: "Todas las materias" por defecto + escribir para sugerir + cambiar materia lista todo */
function abrirBuscadorGeneral() {
    document.getElementById("select-materia").value = "Todas";
    document.getElementById("input-busqueda").value = "";
    temaChipActivo = null;
    irTab("buscar");
}

function filtrarPorMateria(materia) {
    document.getElementById("select-materia").value = materia;
    document.getElementById("input-busqueda").value = "";
    temaChipActivo = null;
    irTab("buscar");
}

function alCambiarMateria() {
    temaChipActivo = null;
    document.getElementById("sugerencias-box").style.display = "none";
    renderizarResultados();
}

function alEscribirBusqueda() {
    const texto = document.getElementById("input-busqueda").value.trim().toLowerCase();
    const materia = document.getElementById("select-materia").value;
    const box = document.getElementById("sugerencias-box");

    renderizarResultados();

    if (!texto) {
        box.style.display = "none";
        return;
    }

    // Sugerencias de temas/títulos coincidentes (como pantalla 07)
    const coincidencias = recursosData.filter(r => {
        const okMat = materia === "Todas" || r.materia === materia;
        return okMat && (r.titulo.toLowerCase().includes(texto) || r.tema.toLowerCase().includes(texto));
    });

    if (coincidencias.length > 0) {
        box.style.display = "block";
        box.innerHTML = coincidencias.slice(0, 4).map(c => `
      <div class="sugerencia-item" onclick="elegirSugerencia('${c.titulo}')">
        <span>🔍</span> <span>${c.titulo} <small style="color:#6b7280;">(${c.tema})</small></span>
      </div>
    `).join("");
    } else {
        box.style.display = "none";
    }
}

function elegirSugerencia(titulo) {
    document.getElementById("input-busqueda").value = titulo;
    document.getElementById("sugerencias-box").style.display = "none";
    renderizarResultados();
}

function seleccionarChipTema(tema) {
    temaChipActivo = (temaChipActivo === tema) ? null : tema;
    renderizarResultados();
}

function cambiarOrdenConCarga(tipo) {
    ordenActual = tipo;
    document.getElementById("sort-valorados").classList.toggle("activo", tipo === "valorados");
    document.getElementById("sort-recientes").classList.toggle("activo", tipo === "recientes");

    const loader = document.getElementById("loading-busqueda");
    const lista = document.getElementById("lista-resultados");
    document.getElementById("loading-texto").textContent =
        `Cargando... Aplicando filtro '${tipo === "valorados" ? "Mejor valorados" : "Más recientes"}'`;

    lista.style.display = "none";
    loader.style.display = "block";

    setTimeout(() => {
        loader.style.display = "none";
        lista.style.display = "block";
        renderizarResultados();
    }, 450);
}

function renderizarResultados() {
    const materia = document.getElementById("select-materia").value;
    const texto = document.getElementById("input-busqueda").value.trim().toLowerCase();
    const soloPaso = document.getElementById("check-paso").checked;
    const chipsCont = document.getElementById("contenedor-chips");

    // Si hay una materia específica elegida, muestra chips de sus temas; si es "Todas", muestra los temas principales
    const listaTemas = materia === "Todas"
        ? ["Derivadas", "Matrices", "Dinámica"]
        : (temasPorMateria[materia] || []);

    chipsCont.innerHTML = listaTemas.map(t => `
    <button type="button" class="chip ${temaChipActivo === t ? "activo" : ""}" onclick="seleccionarChipTema('${t}')">${t}</button>
  `).join("");

    let filtrados = recursosData.filter(r => {
        const okMat = materia === "Todas" || r.materia === materia;
        const okChip = !temaChipActivo || r.tema === temaChipActivo;
        const okTexto = !texto ||
            r.titulo.toLowerCase().includes(texto) ||
            r.tema.toLowerCase().includes(texto) ||
            r.materia.toLowerCase().includes(texto);
        const okPaso = !soloPaso || r.pasoAPaso;
        return okMat && okChip && okTexto && okPaso;
    });

    if (ordenActual === "valorados") filtrados.sort((a, b) => b.rating - a.rating);
    else filtrados.sort((a, b) => a.reciente - b.reciente);

    document.getElementById("contador-resultados").textContent =
        `Se encontraron ${filtrados.length} resultados`;

    const lista = document.getElementById("lista-resultados");
    if (filtrados.length === 0) {
        lista.innerHTML = `<p class="subtitulo">No encontramos explicaciones con ese término. Prueba escribiendo otro tema o seleccionando "Todas las materias".</p>`;
        return;
    }

    lista.innerHTML = filtrados.map(r => `
    <div class="recurso-card" onclick="abrirDetalle(${r.id})">
      <div>
        ${materia === "Todas" ? `<span class="tag-materia">${r.materia}</span>` : ""}
        <strong>${r.titulo}</strong>
        <div class="subtitulo" style="margin-bottom: 4px;">${r.subtitulo}</div>
        <div class="estrellas">★★★★★ <span style="color:#6b7280; font-size:0.78rem;">${r.rating.toFixed(1).replace(".", ",")} (${r.votos})</span></div>
      </div>
      <span>›</span>
    </div>
  `).join("");
}

/* DETALLE Y PDF */
function abrirDetalle(id, origen = "buscar") {
    const idNum = Number(id);
    recursoActual = recursosData.find(r => Number(r.id) === idNum);
    if (!recursoActual) return;

    paginaActual = 0;

    document.querySelectorAll(".vista").forEach(v => v.classList.remove("activa"));
    document.getElementById("vista-detalle").classList.add("activa");
    actualizarTopbar(true, origen);

    document.getElementById("det-titulo").textContent = `Detalle del recurso ${recursoActual.tema}`;
    document.getElementById("det-meta").innerHTML = `Unidad: ${recursoActual.unidad} · Materia: ${recursoActual.materia}<br>👤 Autor: ${recursoActual.autor}`;
    document.getElementById("pdf-info-paginas").textContent = `PDF · ${recursoActual.paginas.length} páginas`;
    document.getElementById("banner-guardado").style.display = "none";

    actualizarBotonesGuardado();
    renderizarPaginaPdf();
}

function actualizarBotonesGuardado() {
    const idActual = Number(recursoActual.id);
    const guardado = guardadosIds.map(Number).includes(idActual);
    const btnGuardar = document.getElementById("btn-guardar");
    const btnVer = document.getElementById("btn-ir-mis-recursos");

    if (guardado) {
        btnGuardar.textContent = "✓ Guardado en Mis Recursos";
        btnGuardar.style.background = "#e5e7eb";
        btnGuardar.style.color = "#111827";
        btnVer.style.display = "block";
    } else {
        btnGuardar.textContent = "Guardar en mis recursos";
        btnGuardar.style.background = "var(--primario)";
        btnGuardar.style.color = "#fff";
        btnVer.style.display = "none";
    }
}

function toggleGuardarRecurso() {
    const idActual = Number(recursoActual.id);
    const normalizados = guardadosIds.map(Number);
    const idx = normalizados.indexOf(idActual);
    const banner = document.getElementById("banner-guardado");

    if (idx === -1) {
        guardadosIds.push(idActual);
        banner.textContent = "✓ Recurso guardado con éxito en tus recursos";
        banner.style.display = "block";
    } else {
        guardadosIds.splice(idx, 1);
        banner.style.display = "none";
    }
    localStorage.setItem("eduspace_guardados_v2", JSON.stringify(guardadosIds));
    actualizarBotonesGuardado();
}

function renderizarPaginaPdf() {
    const total = recursoActual.paginas.length;
    const pag = recursoActual.paginas[paginaActual];
    document.getElementById("pdf-contenido-pagina").innerHTML = `
    <div>
      <small style="font-size:0.7rem; color:#6b7280; font-weight:700;">${pag.encabezado}</small>
      <h4 style="margin:2px 0 6px; font-size:1.05rem;">${pag.titulo}</h4>
      <p style="font-size:0.84rem; margin:0 0 8px; color:#374151;">${pag.texto}</p>
      <div class="formula-box">${pag.formula}</div>
      <strong style="font-size:0.84rem;">Ejemplo paso a paso</strong>
      <div style="font-size:0.82rem; color:#374151; margin-top:4px; line-height:1.5;">
        ${pag.pasos.join("<br>")}
      </div>
    </div>
  `;
    document.getElementById("pdf-num-pagina").textContent = `${paginaActual + 1} / ${total}`;
    document.getElementById("btn-pag-ant").disabled = paginaActual === 0;
    document.getElementById("btn-pag-sig").disabled = paginaActual === total - 1;
}

function cambiarPagina(delta) {
    paginaActual += delta;
    renderizarPaginaPdf();
}

/* VALORACIÓN Y COMUNIDAD */
function abrirComentarios() {
    document.querySelectorAll(".vista").forEach(v => v.classList.remove("activa"));
    document.getElementById("vista-comentarios").classList.add("activa");
    actualizarTopbar(true, "buscar");

    document.getElementById("com-subtitulo").textContent = `${recursoActual.tema} · ${recursoActual.materia} · ${recursoActual.autor}`;
    estrellaSeleccionada = 0;
    document.querySelectorAll(".estrella-btn").forEach(b => b.classList.remove("activa"));
    document.getElementById("btn-enviar-voto").textContent = "Enviar valoración";
    document.getElementById("msg-voto").textContent = "Toca una estrella para valorar";
    document.getElementById("banner-comentario").style.display = "none";
    renderizarComentarios();
}

function seleccionarEstrella(num) {
    estrellaSeleccionada = num;
    document.querySelectorAll(".estrella-btn").forEach((b, i) => {
        b.classList.toggle("activa", i < num);
    });
}

function enviarValoracion() {
    if (estrellaSeleccionada === 0) {
        mostrarError("Selecciona al menos 1 estrella antes de enviar tu valoración.");
        return;
    }
    recursoActual.votos += 1;
    document.getElementById("btn-enviar-voto").textContent = "✓ Valoración enviada";
    document.getElementById("msg-voto").textContent = "¡Gracias por valorar este material!";
}

function publicarComentario() {
    const texto = document.getElementById("texto-comentario").value.trim();
    if (!texto) {
        mostrarError("Escribe un comentario antes de publicar.");
        return;
    }
    recursoActual.comentarios.unshift({ autor: "Tú", hace: "Ahora mismo", texto });
    document.getElementById("texto-comentario").value = "";
    document.getElementById("banner-comentario").style.display = "block";
    renderizarComentarios();
}

function renderizarComentarios() {
    document.getElementById("com-total").textContent = `${recursoActual.comentarios.length} comentarios`;
    const cont = document.getElementById("lista-comentarios");
    if (recursoActual.comentarios.length === 0) {
        cont.innerHTML = `<p class="subtitulo">Aún no hay comentarios. ¡Sé el primero en opinar!</p>`;
        return;
    }
    cont.innerHTML = recursoActual.comentarios.map(c => `
    <div class="comentario-item">
      <div style="display:flex; justify-content:space-between; margin-bottom:4px;">
        <strong>👤 ${c.autor}</strong>
        <span class="subtitulo">${c.hace}</span>
      </div>
      <p style="margin:0; color:#374151;">${c.texto}</p>
    </div>
  `).join("");
}

/* MIS RECURSOS Y SUBIR MATERIAL */
function cambiarTabRecursos(tab) {
    tabRecursosActual = tab;
    document.getElementById("tab-rec-todos").classList.toggle("activo", tab === "todos");
    document.getElementById("tab-rec-guardados").classList.toggle("activo", tab === "guardados");
    document.getElementById("tab-rec-subidos").classList.toggle("activo", tab === "subidos");
    renderizarMisRecursos();
}

function renderizarMisRecursos() {
    const cont = document.getElementById("lista-guardados");
    const idsGuardadosNum = guardadosIds.map(Number);

    let items = [];
    if (tabRecursosActual === "guardados") {
        items = recursosData.filter(r => idsGuardadosNum.includes(Number(r.id)));
    } else if (tabRecursosActual === "subidos") {
        items = recursosData.filter(r => Boolean(r.propio));
    } else {
        items = recursosData.filter(r => idsGuardadosNum.includes(Number(r.id)) || Boolean(r.propio));
    }

    if (items.length === 0) {
        cont.innerHTML = `<p class="subtitulo">No hay materiales en esta pestaña todavía.</p>`;
        return;
    }

    cont.innerHTML = items.map(r => `
    <div class="card-guardado">
      <span class="tag-materia">${r.materia}</span>
      <strong style="display:block;">${r.titulo}</strong>
      <small class="subtitulo">${r.unidad} · ${r.autor}</small>
      <div class="acciones-mini">
        <button type="button" class="btn-mini" onclick="abrirDetalle(${r.id}, 'recursos')">👁 Previsualizar</button>
        <button type="button" class="btn-mini" onclick="quitarDeMisRecursos(${r.id})">🗑 Quitar</button>
      </div>
    </div>
  `).join("");
}

function quitarDeMisRecursos(id) {
    const idNum = Number(id);
    const recurso = recursosData.find(r => Number(r.id) === idNum);

    // Siempre lo sacamos de guardados si estaba ahí
    guardadosIds = guardadosIds.filter(item => Number(item) !== idNum);
    localStorage.setItem("eduspace_guardados_v2", JSON.stringify(guardadosIds));

    // Si era un aporte propio tuyo, también lo quitamos de la lista de aportes propios
    // (y del catálogo si solo existía como aporte local)
    if (recurso && recurso.propio) {
        recurso.propio = false;
        if (String(recurso.id).length > 4) {
            recursosData = recursosData.filter(r => Number(r.id) !== idNum);
        }
        localStorage.setItem("eduspace_recursos_v2", JSON.stringify(recursosData));
    }

    if (recursoActual && Number(recursoActual.id) === idNum) {
        actualizarBotonesGuardado();
    }

    renderizarResultados();
    renderizarMisRecursos();
}

function abrirSubirMaterial() {
    document.querySelectorAll(".vista").forEach(v => v.classList.remove("activa"));
    document.getElementById("vista-subir").classList.add("activa");
    actualizarTopbar(true, "recursos");
}

function procesarSubida(e) {
    e.preventDefault();
    const archivo = document.getElementById("subir-archivo").files[0];
    if (!archivo || !archivo.name.toLowerCase().endsWith(".pdf")) {
        mostrarError("Selecciona un archivo en formato PDF válido.");
        return;
    }
    if (archivo.size > 50 * 1024 * 1024) {
        mostrarError("El archivo supera el límite de 50 MB.");
        return;
    }

    const materia = document.getElementById("subir-materia").value;
    const titulo = document.getElementById("subir-titulo").value.trim();
    const tipo = document.getElementById("subir-tipo").value;
    const desc = document.getElementById("subir-desc").value.trim() || "Explicación paso a paso";

    const nuevo = {
        id: Date.now(),
        titulo,
        subtitulo: desc,
        materia,
        tema: titulo.split(" ")[0],
        unidad: "U1",
        autor: "Andrea (Tú Aporte)",
        rating: 5.0,
        votos: 1,
        reciente: 0,
        pasoAPaso: true,
        propio: true,
        paginas: [
            {
                encabezado: `${materia.toUpperCase()} · ${tipo.toUpperCase()}`,
                titulo,
                texto: desc,
                formula: "Material verificado subido por la comunidad",
                pasos: ["1. Revisa los conceptos clave", "2. Practica con los ejercicios propuestos."]
            }
        ],
        comentarios: []
    };

    recursosData.unshift(nuevo);
    guardadosIds.unshift(nuevo.id);
    localStorage.setItem("eduspace_recursos_v2", JSON.stringify(recursosData));
    localStorage.setItem("eduspace_guardados_v2", JSON.stringify(guardadosIds));

    document.getElementById("preview-subido").innerHTML = `
    <strong>${nuevo.titulo}</strong>
    <p class="subtitulo" style="margin:4px 0;">${nuevo.materia} · ${tipo}</p>
    <small style="color:#374151;">${nuevo.subtitulo}</small>
  `;

    e.target.reset();
    document.querySelectorAll(".vista").forEach(v => v.classList.remove("activa"));
    document.getElementById("vista-subir-ok").classList.add("activa");
    actualizarTopbar(true, "recursos");
}

renderizarResultados();