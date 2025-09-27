const personajes = {
    goku: {
        nombre: "Goku",
        imagen: "https://dragonball-api.com/characters/goku_normal.webp",
        descripcion: "Protagonista de Dragon Ball Z. Goku es un saiyajin criado en la Tierra, conocido por su gran corazón, espíritu de lucha y deseo de proteger a sus amigos y al planeta. Su historia está llena de batallas épicas, entrenamientos intensos y una personalidad alegre y humilde que inspira a todos a su alrededor.",
        transformaciones: [
            {nombre: "Super Saiyajin", imagen: "https://dragonball-api.com/transformaciones/goku_ssj.webp"},
            {nombre: "Super Saiyajin 3", imagen: "https://dragonball-api.com/transformaciones/goku_ssj3.webp"}
        ]
    },
    vegeta: {
        nombre: "Vegeta",
        imagen: "https://dragonball-api.com/characters/vegeta_normal.webp",
        descripcion: "Príncipe de los Saiyajins. Vegeta es orgulloso, competitivo y ambicioso. Su historia en Dragon Ball Z muestra una gran evolución: de villano a aliado, luchando por superar a Goku y proteger a su familia. Su carácter fuerte y determinación lo convierten en uno de los personajes más complejos y admirados de la serie.",
        transformaciones: [
            {nombre: "Super Saiyajin", imagen: "https://dragonball-api.com/transformaciones/vegeta SSJ (2).webp"},
            {nombre: "Majin Vegeta", imagen: "https://dragonball-api.com/transformaciones/vegeta SSJ2.webp"}
        ]
    },
    Piccolo: {
        nombre: "Piccolo",
        imagen: "https://dragonball-api.com/characters/picolo_normal.webp",
        descripcion: "Piccolo es un guerrero Namekiano conocido por su inteligencia, habilidades de combate y su evolución de enemigo a aliado. Es mentor de Gohan y juega un papel fundamental en la defensa de la Tierra, mostrando gran lealtad y sabiduría.",
        transformaciones: [
            {nombre: "Piccolo Orange", imagen: "https://dragonball-api.com/transformaciones/picolo orange.webp"}
        ]
    },
    gohan: {
        nombre: "Gohan",
        imagen: "https://dragonball-api.com/characters/gohan.webp",
        descripcion: "Gohan es el hijo mayor de Goku. Destaca por su gran potencial y poder oculto, así como por su bondad y sentido de justicia. A lo largo de la serie, Gohan pasa de ser un niño tímido a convertirse en uno de los guerreros más poderosos del universo Dragon Ball.",
        transformaciones: [
            {nombre: "Super Saiyajin 2", imagen: "https://dragonball-api.com/transformaciones/Gohan_joven_ssj2.webp"},
            {nombre: "Gohan Beast", imagen: "https://dragonball-api.com/transformaciones/beast_gohan___dragon_ball_super_super_hero_by_rmrlr2020_dfbqvta-pre.webp"}
        ]
    }
};

const lista = document.getElementById('personajes-lista');
const detalle = document.getElementById('detalle-personaje');

function mostrarInicio() {
    var html = '<img src="https://web.dragonball-api.com/images-compress/android-icon-192x192.webp" alt="Dragon Ball Z" class="inicio-img">';
    html += '<h2>Dragon Ball Z</h2>';
    html += '<p class="inicio-desc">Bienvenido. Selecciona un personaje del menú para ver su información, imagen y transformaciones.</p>';
    detalle.innerHTML = html;
}
mostrarInicio();

function mostrarPersonaje(id) {
    const personaje = personajes[id];
    var html = '<img src="' + personaje.imagen + '" alt="' + personaje.nombre + '">';
    html += '<h2>' + personaje.nombre + '</h2>';
    html += '<p>' + personaje.descripcion + '</p>';

    if (personaje.transformaciones && personaje.transformaciones.length > 0) {
        html += '<div class="transformaciones"><h3>Transformaciones</h3><div class="transformaciones-lista">';
        for (var i = 0; i < personaje.transformaciones.length; i++) {
            html += '<div class="transformacion">';
            html += '<img src="' + personaje.transformaciones[i].imagen + '" alt="' + personaje.transformaciones[i].nombre + '">';
            html += '<div>' + personaje.transformaciones[i].nombre + '</div>';
            html += '</div>';
        }
        html += '</div></div>';
    }
    detalle.innerHTML = html;
}

lista.addEventListener('click', function(e) {
    let li = e.target.closest('li[data-id]');
    if (li) {
        const id = li.getAttribute('data-id');
        mostrarPersonaje(id);
    }
});