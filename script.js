const preguntas = [
    { letra: "A", palabra: "antü", pista: "En mapuche significa sol. Representa el color amarillo de la bandera." },
    { letra: "B", palabra: "bandera", pista: "Símbolo de identidad con colores que representan el cielo, la tierra y la fuerza." },
    { letra: "C", palabra: "cayun", pista: "Apellido mapuche que puede significar fuerza o justicia." },
    { letra: "D", palabra: "diversidad", pista: "Valor que reconoce las distintas culturas que forman parte de nuestro país." },
    { letra: "E", palabra: "ley 26.160", pista: "Norma que protege los territorios indígenas frente a desalojos." },
    { letra: "F", palabra: "flecha", pista: "En la bandera representa la lucha y defensa cultural." },
    { letra: "G", palabra: "guanaco", pista: "Animal importante para la vida cotidiana y el abrigo del pueblo mapuche." },
    { letra: "H", palabra: "historia", pista: "Relato del pasado que nos ayuda a entender quiénes somos." },
    { letra: "I", palabra: "identidad", pista: "Lo que nos define como personas o pueblos." },
    { letra: "J", palabra: "rojo", pista: "Color que simboliza la fuerza y la sangre derramada." },
    { letra: "L", palabra: "lonko", pista: "Autoridad o líder espiritual y social mapuche." },
    { letra: "M", palabra: "mapu", pista: "Significa tierra en mapudungun, color verde de la bandera." },
    { letra: "N", palabra: "ñuke", pista: "Palabra que significa madre, símbolo de protección y vida." },
    { letra: "O", palabra: "orgullo", pista: "Sentimiento de valorar las raíces culturales." },
    { letra: "P", palabra: "pewma", pista: "Sueño o visión espiritual que guía a las personas." },
    { letra: "Q", palabra: "quimün", pista: "Sabiduría o conocimiento ancestral." },
    { letra: "R", palabra: "ruca", pista: "Vivienda tradicional de madera y barro." },
    { letra: "S", palabra: "solidaridad", pista: "Valor de ayuda y respeto mutuo." },
    { letra: "T", palabra: "trutruka", pista: "Instrumento musical hecho de caña, usado en ceremonias." },
    { letra: "U", palabra: "unidad", pista: "Representa la unión del pueblo." },
    { letra: "V", palabra: "verde", pista: "Color que representa la naturaleza y la conexión con la tierra." },
    { letra: "W", palabra: "wenufoye", pista: "Significa 'Canelo del Cielo', bandera mapuche creada en 1992." },
    { letra: "Z", palabra: "zomo", pista: "Mujer, símbolo de fortaleza y sabiduría." }
  ];
  
  const rosco = document.getElementById("rosco");
  const pistaDiv = document.getElementById("pista");
  const respuestaInput = document.getElementById("respuesta");
  const checkBtn = document.getElementById("checkBtn");
  const pasapalabraBtn = document.getElementById("pasapalabraBtn");
  const resultadoDiv = document.getElementById("resultado");
  
  let indexActual = 0;
  
  // Dibujar rosco circular
  function dibujarRosco() {
    const radio = 200;
    const centroX = 250;
    const centroY = 250;
    const total = preguntas.length;
  
    preguntas.forEach((pregunta, i) => {
      const angle = (i / total) * 2 * Math.PI - Math.PI / 2;
      const x = centroX + radio * Math.cos(angle) - 25;
      const y = centroY + radio * Math.sin(angle) - 25;
      const div = document.createElement("div");
      div.classList.add("letter");
      div.textContent = pregunta.letra;
      div.style.left = `${x}px`;
      div.style.top = `${y}px`;
      rosco.appendChild(div);
      pregunta.div = div;
    });
  }
  
  dibujarRosco();
  mostrarPista();
  
  function mostrarPista() {
    pistaDiv.textContent = preguntas[indexActual].pista;
  }
  
  function siguiente() {
    indexActual++;
    if (indexActual >= preguntas.length) indexActual = 0;
    mostrarPista();
    respuestaInput.value = "";
    resultadoDiv.textContent = "";
  }
  
  function comprobar() {
    const respuesta = respuestaInput.value.trim().toLowerCase();
    const palabraCorrecta = preguntas[indexActual].palabra.toLowerCase();
  
    if (respuesta === palabraCorrecta) {
      preguntas[indexActual].div.style.backgroundColor = "green";
      resultadoDiv.textContent = "¡Correcto!";
    } else if (respuesta === "pasapalabra" || respuesta === "") {
      resultadoDiv.textContent = "Pasapalabra";
    } else {
      preguntas[indexActual].div.style.backgroundColor = "red";
      resultadoDiv.textContent = "Incorrecto. La respuesta correcta era: " + preguntas[indexActual].palabra;
    }
  
    siguiente();
  }
  
  checkBtn.addEventListener("click", comprobar);
  pasapalabraBtn.addEventListener("click", siguiente);
  
  
  
  