const defaultGameState = {
  // Propiedades del personaje
  personaje: {
    name: "Vala-reth",
    health: 30,
    strength: 12,
    strengthBonus: 0,
    defense: 8,
    defenseBonus: 0,
    currentRoom: 1,
    gold: 10,
    potions: 2,
  }, 
  
  // mapa
  map: {
    // 5 Salas 
    rooms: [
      {
        id: 0,
        name: "Vacío",
        north: 0,
        south: 0,
        west: 0,
        east: 0,
        monsterProb: 0,
        isShop: false,
        description: "Fuera de la zona de juego",
      },
      {
        id: 1,
        name: "Bosque lúminar",
        north: 2,
        south: 0,
        west: 0,
        east: 3,
        monsterProb: 0.3,
        isShop: false,
        description: "Un bosque peligroso",
        img: "bosque.png",
      },
      {
        id: 2,
        name: "Camara del Ocaso",
        north: 4,
        south: 1,
        west: 0,
        east: 0,
        monsterProb: 0.7,
        isShop: false,
        description: "Una cámara importante con un tesoro escondido",
        img: "camara.png",
      },
      {
        id: 3,
        name: "Mirador de lúminar",
        north: 0,
        south: 0,
        west: 1,
        east: 5,
        monsterProb: 0.5,
        isShop: false,
        descripcion: "Un mirador con vistas",
        img: "mirador.png",
      },
      {
        id: 4,
        name: "Puente del Guardián",
        north: 0,
        south: 2,
        west: 0,
        east: 0,
        monsterProb: 0.5,
        isShop: false,
        descripcion: "Un puente antiguo y estrecho custodiado.",
        img: "puente.png",
      },
      {
        id: 5,
        name: "Portal del Ánima",
        north: 0,
        south: 0,
        west: 3,
        east: 0,
        monsterProb: 0.8,
        isShop: 0,
        descripcion: "Un portal peligroso",
        img: "puente.png",
      },
       {
        id: 6,
        name: "Tienda de utensilios",
        north: 0,
        south: 0,
        west: 0,
        east: 1,
        monsterProb: 0,
        isShop: true,
        descripcion: "Tienda de compras",
        img: "tienda.png",
      },

    ], 
    
    // 5 monstruos
    enemigos: [
      {
        name: "Orco Espadachín",
        isBoss: false,
        description: "Monstruo tipo Orco Espadachín",
        health: 6,
        strength: 15,
        defense: 5,
        img: "monstruo1.png",
      },
      {
        name: "Espectro del Ánima",
        isBoss: false,
        description: "Monstruo tipo Espectro del Ánima",
        health: 6,
        strength:10,
        defense: 2,
        img: "monstruo2.png",
      },
      {
        name: "Centinela",
        isBoss: false,
        description: "Monstruo tipo Centinela",
        strength: 6,
        health: 4,
        defense: 6,
        img: "monstruo3.png",
      },
      {
        name: "Troll",
        isBoss: false,
        description: "Monstruo tipo Troll",
        strength: 10,
        health: 7,
        defense: 4,
        img: "monstruo4.png",
      },
      {
        name: "Gárgola",
        isBoss: true,
        description: "Monstruo tipo Gárgola",
        health: 50,
        strength: 20,
        defense: 10,
        img: "monstruo5.png",
      }, 
    ],
  },
};


// Busco la sala comparando el ID uno por uno
function localizarSala(idABuscar) {
    let todasLasSalas = defaultGameState.map.rooms;
    
    for (let i = 0; i < todasLasSalas.length; i++) {
        if (todasLasSalas[i].id === idABuscar) {
            return todasLasSalas[i]; // sala encontrada
        }
    }
    return null; 
}

function ActualizarSala(datosSala) {
    // Guardamos los elementos en variables 
    let contenedorTexto = document.getElementById('room-output');
    let imagenEscenario = document.getElementById('escenario-img');

    //si no hay datos, no hacemos nada
    if (!datosSala) return;

    //  calculo las salidas disponibles 
    let textoSalidas = "Salidas: ";
    if (datosSala.north !== 0) textoSalidas += "Norte ";
    if (datosSala.south !== 0) textoSalidas += "Sur ";
    if (datosSala.east !== 0) textoSalidas += "Este ";
    if (datosSala.west !== 0) textoSalidas += "Oeste ";

    // Actualizo el texto usando innerHTML
    if (contenedorTexto) {
    contenedorTexto.innerHTML = "<h3>" + datosSala.name + "</h3>" +
    "<p>" + datosSala.description + "</p>" +
    "<p><strong>" + textoSalidas + "</strong></p>";
    }

    // Actualizamo la imagen
    if (imagenEscenario) {
        imagenEscenario.src = "./assets/images/salas/" + datosSala.img;
    }
}

function mostrarMovimiento(){

  
}