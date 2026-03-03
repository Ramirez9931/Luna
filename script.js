let clickCount = 0;

// Crear estrellas en el fondo (como en el código original)
for (let i = 0; i < 200; i++) {
    let star = document.createElement("div");
    star.className = "star";
    star.style.top = Math.random() * window.innerHeight + "px";
    star.style.left = Math.random() * window.innerWidth + "px";
    star.style.animationDuration = (Math.random() * 3 + 1) + "s";
    document.querySelector(".stars").appendChild(star);
}

// Función para generar más estrellas con cada clic en la luna
function generateStars() {
    for (let i = 0; i < 50; i++) {
        let star = document.createElement("div");
        star.className = "star";
        star.style.top = Math.random() * window.innerHeight + "px";
        star.style.left = Math.random() * window.innerWidth + "px";
        star.style.animationDuration = (Math.random() * 3 + 1) + "s";
        document.querySelector(".stars").appendChild(star);
    }
}

function displayMessage(count) {
    let message = "";
    switch (count) {
        case 1:
            message = "Así como la luna le da brillo a la noche, tú le das brillo a mi vida 💫";
            break;
        case 2:
            message = "Así como la noche necesita de la luna, yo te necesito siempre en mi vida 🌙";
            break;
        case 3:
            message = "Te amo tanto, así como la luna ama a las estrellas ✨";
            break;
        case 4:
            message = "¡Gracias por darle brillo a mi vida, siempre juntos! 💖";
            break;
        default:
            message = `Esta luna la vi ayer y le tomé una foto pensando en ti, <br>
            en que así como ella se ve grande en la noche y destaca en ella, <br>
            así lo haces vos en mi vida, dando siempre una esperanza en todo, <br>
            dando una alegría, un brillo y amor inigualables. <br><br>
            Así como la luna es única en este mundo, <br>
            así sos vos única en mi vida y en este universo tan lindo. <br><br>
            Gracias mi amor por lo que sos, lo que me generas, lo que me das como persona y lo linda que eres para esta vida, te amo infinitamente. <br>
            Nuestro amor es como una supernova (una explosión que causa muchos sentimientos, <br>
            detalles y momentos únicos que recordaremos toda nuestra vida) 💙`;
            break;
    }

    // Mostrar el mensaje en la carta usando innerHTML para que se interpreten los <br>
    document.querySelector(".message").innerHTML = message;
}

// Función que se ejecuta al hacer clic sobre la luna
function handleMoonClick() {
    clickCount++; // Aumentar el contador de clics

    // Generar más estrellas en el fondo
    generateStars();

    // Cambiar el mensaje dentro de la carta según el número de clics
    displayMessage(clickCount);
}

// Función para abrir la carta al hacer clic en el sobre
function openLetter() {
    document.querySelector(".envelope").style.display = "none";
    document.getElementById("letter").style.display = "block";
}

// Evento para abrir la carta al hacer clic en el sobre
document.querySelector(".envelope").addEventListener("click", openLetter);

// Evento para hacer clic en la luna y cambiar el mensaje
document.querySelector(".moon-container").addEventListener("click", handleMoonClick);