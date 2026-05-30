// ===== ELEMENTOS DEL DOM =====
const form = document.getElementById('saludoForm');
const resultSection = document.getElementById('resultSection');
const saludoGenerado = document.getElementById('saludoGenerado');
const btnCopy = document.getElementById('btnCopy');
const btnRegenerate = document.getElementById('btnRegenerate');
const btnShareWhatsApp = document.getElementById('btnShareWhatsApp');
const copyFeedback = document.getElementById('copyFeedback');

// ===== PLANTILLAS DE SALUDOS =====
const plantillas = {
    cumpleanos: {
        calido: [
            "🎂 ¡Feliz cumpleaños, {recibe}! 🎉\n\n{nombre} te desea un día maravilloso lleno de alegría, abrazos y todo el cariño que te mereces. Que este nuevo año venga cargado de sueños cumplidos y momentos inolvidables. 🌟\n\n¡Disfruta muchísimo tu día! 🎈",
            "🎈 ¡Feliz vuelta al sol, {recibe}! ☀️\n\n{nombre} te envía un abrazo gigante y los mejores deseos en tu día especial. Que la vida te regale tantas sonrisas como las que tú compartes con quienes te rodean. 🌸\n\n¡Brindo por ti! 🥂"
        ],
        formal: [
            "Estimado/a {recibe},\n\nEn nombre de {nombre}, le extiendo una cordial felicitación por su cumpleaños. Deseándole un año próspero, colmado de éxitos y bienestar. Es un placer celebrar esta fecha tan significativa.\n\nReciba un cordial saludo."
        ],
        divertido: [
            "🚨 ¡ALERTA DE CUMPLEAÑOS! 🚨\n\n{recibe}, {nombre} te recuerda que hoy es tu día y no hay excusa para no celebrar a lo grande. 🥳 Que la torta sea enorme, los regalos muchos y la resaca… bueno, ya veremos mañana. 😜\n\n¡Feliz cumple, crack! 🎂🎉",
            "🎂 ¡Felicidades, {recibe}! 🎉\n\n{nombre} dice que hoy tienes permitido todo: comer pastel hasta reventar, bailar como si nadie te viera y pedir todos los deseos que quieras. ¡Es tu día y las reglas las pones tú! 😎\n\n¡A celebrar se ha dicho! 🥳🍰"
        ],
        inspirador: [
            "🌟 ¡Feliz cumpleaños, {recibe}! 🌟\n\n{nombre} te desea que este nuevo año sea el comienzo de tu mejor versión. Cada día es una página en blanco y tú tienes el lápiz. Escribe una historia extraordinaria. 🚀\n\n¡El mundo espera tu brillo! ✨"
        ],
        breve: [
            "🎂 ¡Feliz cumple, {recibe}! {nombre} te desea un día espectacular. 🎉🥳"
        ]
    },
    aniversario: {
        calido: [
            "💍 ¡Feliz aniversario, {recibe}! 💖\n\n{nombre} celebra junto a ti este día tan especial. Que el amor, la complicidad y la felicidad sigan siendo los protagonistas de su historia. 🌹\n\n¡Por muchos años más juntos! 🥂"
        ],
        formal: [
            "Estimado/a {recibe},\n\n{nombre} les felicita cordialmente por su aniversario. Que este nuevo año juntos esté lleno de armonía, comprensión y crecimiento mutuo. Reciban un afectuoso saludo."
        ],
        divertido: [
            "💍 ¡Aniversario, {recibe}! 🎉\n\n{nombre} dice que sigan rompiéndola juntos, que el amor es como el WiFi: a veces falla, pero cuando funciona bien, es lo mejor del mundo. 📶❤️\n\n¡Felicidades, pareja poderosa! 😍"
        ],
        inspirador: [
            "💖 ¡Feliz aniversario, {recibe}! ✨\n\n{nombre} admira la hermosa historia que están construyendo. Que cada capítulo sea aún más emocionante que el anterior. El amor verdadero inspira. 🌟"
        ],
        breve: [
            "💍 ¡Feliz aniversario, {recibe}! {nombre} les desea amor y felicidad. 💖🥂"
        ]
    },
    felicitacion: {
        calido: [
            "🏆 ¡Muchas felicidades, {recibe}! 🎉\n\n{nombre} está muy orgulloso/a de ti y de este gran logro. Te lo has ganado con esfuerzo y dedicación. ¡Sigue brillando! ✨\n\n¡Enhorabuena! 👏"
        ],
        formal: [
            "Estimado/a {recibe},\n\n{nombre} le extiende una sincera felicitación por su notable logro. Es un reflejo de su dedicación y excelencia. Le deseo continuidad de éxitos en sus futuros proyectos."
        ],
        divertido: [
            "🏆 ¡AAAAAAHHH, {recibe}! 🎉\n\n{nombre} está que no cabe de la emoción por tu logro. ¿Ves como sí se podía? Eres un/a máquina. ¡A celebrar que el mundo sepa lo crack que eres! 🥳👏"
        ],
        inspirador: [
            "🚀 ¡Felicidades, {recibe}! 🌟\n\n{nombre} te recuerda que los grandes sueños se construyen paso a paso, y tú acabas de dar uno gigante. Que este logro sea el primero de muchos. ¡El cielo es el límite! 🌠"
        ],
        breve: [
            "🏆 ¡Felicidades, {recibe}! {nombre} celebra tu logro. 👏✨"
        ]
    },
    agradecimiento: {
        calido: [
            "🙏 ¡Gracias de corazón, {recibe}! 💖\n\n{nombre} quiere expresarte su más sincero agradecimiento por tu apoyo, tu tiempo y tu generosidad. Personas como tú hacen la diferencia. 🌸\n\n¡Eternamente agradecido/a! 🤗"
        ],
        formal: [
            "Estimado/a {recibe},\n\n{nombre} desea expresarle su más profundo agradecimiento por su valiosa contribución. Su apoyo ha sido fundamental y es profundamente valorado. Quedo a su disposición."
        ],
        divertido: [
            "🙏 ¡Gracias, gracias, gracias, {recibe}! 🥹\n\n{nombre} te debe mínimo una pizza (o dos) por todo tu apoyo. Eres el/la mejor y no sabes cuánto valoro tenerte en mi vida. 🍕❤️\n\n¡Mil gracias, héroe sin capa! 🦸"
        ],
        inspirador: [
            "🙏 Gracias, {recibe}. 🌟\n\n{nombre} reconoce que los gestos generosos como el tuyo son los que mueven el mundo. Gracias por recordarme que la bondad existe. ✨"
        ],
        breve: [
            "🙏 ¡Gracias, {recibe}! {nombre} valora muchísimo tu apoyo. 💖"
        ]
    },
    bienvenida: {
        calido: [
            "👋 ¡Bienvenido/a, {recibe}! 🎉\n\n{nombre} te recibe con los brazos abiertos y mucha ilusión. Este es un lugar donde brillarás, aprenderás y crecerás. ¡Qué alegría tenerte aquí! 🌟\n\n¡A conquistar el mundo juntos! 🚀"
        ],
        formal: [
            "Estimado/a {recibe},\n\n{nombre} le da la más cordial bienvenida. Es un honor contar con su presencia y confiamos en que su incorporación será muy valiosa. Le deseamos una excelente experiencia."
        ],
        divertido: [
            "👋 ¡Bienvenido/a al equipo, {recibe}! 🥳\n\n{nombre} te avisa que aquí se trabaja duro… pero también nos divertimos mucho. Prepárate para buenos momentos, café y risas. ☕😄\n\n¡Que empiece la aventura! 🚀"
        ],
        inspirador: [
            "🌟 ¡Bienvenido/a, {recibe}! 🚀\n\n{nombre} te dice que este es el comienzo de algo increíble. Trae tus sueños, tus ideas y tus ganas. Aquí hay espacio para que crezcas sin límites. ✨"
        ],
        breve: [
            "👋 ¡Bienvenido/a, {recibe}! {nombre} te desea lo mejor en esta nueva etapa. 🌟"
        ]
    },
    motivacional: {
        calido: [
            "💪 ¡Ánimo, {recibe}! 🌟\n\n{nombre} quiere recordarte lo fuerte y capaz que eres. Los días difíciles también pasan, y tú tienes todo para superar cualquier reto. Confía en ti. ✨\n\n¡Estoy contigo! 🤗"
        ],
        formal: [
            "Estimado/a {recibe},\n\n{nombre} desea transmitirle un mensaje de aliento. Confíe en sus capacidades y mantenga el enfoque. Cada desafío es una oportunidad para crecer. Le deseo éxito en todo."
        ],
        divertido: [
            "💪 ¡Eh, {recibe}! 🦸\n\n{nombre} te recuerda que eres más duro/a que la semana sin café. Levántate, sacúdete el polvo y ve por todo. ¡Que nada te detenga, fiera! 🚀😎"
        ],
        inspirador: [
            "🚀 ¡{recibe}, hoy es tu día! 🌟\n\n{nombre} cree en ti y en tu potencial infinito. Los obstáculos son solo escalones hacia tu mejor versión. Respira hondo, sonríe y avanza con todo. ✨"
        ],
        breve: [
            "💪 ¡Ánimo, {recibe}! {nombre} cree en ti. ¡A por todas! 🚀"
        ]
    },
    amistad: {
        calido: [
            "🤝 ¡Hola, {recibe}! 💛\n\n{nombre} quiere que sepas lo importante que eres. La amistad es uno de los tesoros más valiosos de la vida, y tenerte como amigo/a es un verdadero regalo. 🌸\n\n¡Gracias por existir! 🫶"
        ],
        formal: [
            "Estimado/a {recibe},\n\n{nombre} valora enormemente su amistad y le envía un cordial saludo. Es un honor contar con personas tan íntegras en la vida. Reciba un afectuoso abrazo."
        ],
        divertido: [
            "🤝 ¡{recibe}! 😂\n\n{nombre} te manda un saludo y te recuerda que eres de las pocas personas que aguantan sus locuras. Eso se llama amistad verdadera. ¡Eres el/la mejor! 🫶😜"
        ],
        inspirador: [
            "🌟 {recibe}, gracias por ser luz. ✨\n\n{nombre} admira la persona que eres y agradece cada momento compartido. La amistad verdadera inspira, y tú inspiras muchísimo. 🚀"
        ],
        breve: [
            "🤝 ¡Un abrazo, {recibe}! {nombre} valora tu amistad. 💛"
        ]
    },
    amor: {
        calido: [
            "❤️ Hola, mi {recibe}. 💖\n\n{nombre} quiere recordarte lo especial que eres. Cada día a tu lado es un regalo. Gracias por llenar mi vida de luz, risas y amor. 🌹\n\nTe quiero muchísimo. 💕"
        ],
        formal: [
            "Querido/a {recibe},\n\n{nombre} desea expresarle el profundo cariño y respeto que siente. Su presencia embellece cada instante. Reciba todo mi afecto en estas palabras."
        ],
        divertido: [
            "❤️ ¡{recibe}! 😍\n\n{nombre} te avisa que estás en peligro… de ser demasiado increíble. No hay escapatoria: te quiero un montón y pienso seguir recordándotelo. 🥰💘\n\nAguanta, que voy por más abrazos. 🤗"
        ],
        inspirador: [
            "💫 {recibe}, eres magia. ✨\n\n{nombre} siente que contigo la vida tiene más color. Gracias por ser compañía, inspiración y hogar. Nada es imposible a tu lado. 🌠\n\nTe amo. 💖"
        ],
        breve: [
            "❤️ {recibe}, {nombre} te quiere con todo el corazón. 💕🌹"
        ]
    }
};

// ===== FUNCIÓN PARA OBTENER PLANTILLA ALEATORIA =====
function obtenerPlantilla(tipo, tono) {
    const tipoPlantillas = plantillas[tipo];
    if (!tipoPlantillas) return null;

    // Si no hay plantilla para el tono específico, usar "calido" como fallback
    const tonoPlantillas = tipoPlantillas[tono] || tipoPlantillas['calido'];
    if (!tonoPlantillas || tonoPlantillas.length === 0) return null;

    // Seleccionar una plantilla aleatoria
    const indiceAleatorio = Math.floor(Math.random() * tonoPlantillas.length);
    return tonoPlantillas[indiceAleatorio];
}

// ===== FUNCIÓN PARA REEMPLAZAR VARIABLES EN PLANTILLA =====
function reemplazarVariables(plantilla, nombreSaluda, nombreRecibe, detalle) {
    let mensaje = plantilla
        .replace(/\{nombre\}/g, nombreSaluda)
        .replace(/\{recibe\}/g, nombreRecibe);

    // Si hay detalle adicional, agregarlo al final
    if (detalle && detalle.trim() !== '') {
        mensaje += `\n\n💬 ${detalle.trim()}`;
    }

    return mensaje;
}

// ===== FUNCIÓN PRINCIPAL: GENERAR SALUDO =====
function generarSaludo(e) {
    e.preventDefault();

    // Obtener valores del formulario
    const nombreSaluda = document.getElementById('nombreSaluda').value.trim();
    const nombreRecibe = document.getElementById('nombreRecibe').value.trim();
    const tipoSaludo = document.getElementById('tipoSaludo').value;
    const tono = document.getElementById('tono').value;
    const detalle = document.getElementById('detalle').value.trim();

    // Validación básica
    if (!nombreSaluda || !nombreRecibe || !tipoSaludo || !tono) {
        alert('⚠️ Por favor, completa todos los campos obligatorios.');
        return;
    }

    // Obtener plantilla
    const plantilla = obtenerPlantilla(tipoSaludo, tono);
    if (!plantilla) {
        alert('⚠️ No se encontró una plantilla para esa combinación. Intenta con otra.');
        return;
    }

    // Generar mensaje final
    const mensajeFinal = reemplazarVariables(plantilla, nombreSaluda, nombreRecibe, detalle);

    // Mostrar resultado
    saludoGenerado.textContent = mensajeFinal;
    resultSection.style.display = 'block';

    // Hacer scroll suave al resultado
    resultSection.scrollIntoView({ behavior: 'smooth', block: 'center' });

    // Ocultar feedback de copia si estaba visible
    copyFeedback.classList.remove('show');
}

// ===== FUNCIÓN PARA COPIAR AL PORTAPAPELES =====
async function copiarAlPortapapeles() {
    const texto = saludoGenerado.textContent;
    if (!texto) return;

    try {
        await navigator.clipboard.writeText(texto);
        // Mostrar feedback
        copyFeedback.classList.add('show');
        // Ocultar después de 2.5 segundos
        setTimeout(() => {
            copyFeedback.classList.remove('show');
        }, 2500);
    } catch (err) {
        // Fallback para navegadores que no soportan clipboard API
        const textarea = document.createElement('textarea');
        textarea.value = texto;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        try {
            document.execCommand('copy');
            copyFeedback.classList.add('show');
            setTimeout(() => {
                copyFeedback.classList.remove('show');
            }, 2500);
        } catch (e) {
            alert('⚠️ No se pudo copiar. Por favor, selecciona y copia el texto manualmente.');
        }
        document.body.removeChild(textarea);
    }
}

// ===== FUNCIÓN PARA COMPARTIR POR WHATSAPP =====
function compartirWhatsApp() {
    const texto = saludoGenerado.textContent;
    if (!texto) return;

    // Codificar el texto para la URL de WhatsApp
    const textoCodificado = encodeURIComponent(texto);
    const urlWhatsApp = `https://wa.me/?text=${textoCodificado}`;

    // Abrir en nueva pestaña
    window.open(urlWhatsApp, '_blank', 'noopener,noreferrer');
}

// ===== FUNCIÓN PARA REGENERAR (con los mismos datos) =====
function regenerarSaludo() {
    // Simplemente volver a ejecutar la generación
    form.dispatchEvent(new Event('submit'));
    // Hacer scroll al resultado
    setTimeout(() => {
        resultSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 100);
}

// ===== EVENT LISTENERS =====
form.addEventListener('submit', generarSaludo);
btnCopy.addEventListener('click', copiarAlPortapapeles);
btnRegenerate.addEventListener('click', regenerarSaludo);
btnShareWhatsApp.addEventListener('click', compartirWhatsApp);

// ===== TECLA ENTER EN TEXTAREA NO ENVÍA EL FORMULARIO (a menos que sea Ctrl+Enter) =====
document.getElementById('detalle').addEventListener('keydown', function(e) {
    if (e.key === 'Enter' && !e.ctrlKey && !e.metaKey) {
        e.stopPropagation();
    }
});

// ===== INICIALIZACIÓN: OCULTAR SECCIÓN DE RESULTADO =====
resultSection.style.display = 'none';

console.log('✨ Generador de saludos personalizados listo.');
console.log('📝 Completa el formulario y genera saludos únicos para redes sociales.');

