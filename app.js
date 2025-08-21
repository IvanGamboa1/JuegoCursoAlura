let numeroSecreto = 0;
let intentos = 0;
let listaNumerosSorteados = [];
let numeroMaximo = 10;

function asignarTextoElemento(elemento, texto) {
  let elementoHTML = document.querySelector(elemento);
  elementoHTML.innerHTML = texto;
  return;
}

function intentosDeUsuario(){

    let numeroUsuario = (document.getElementById('valorUsuario').value);


    if (numeroUsuario == numeroSecreto) {
      asignarTextoElemento('p', `acertaste el número secreto en ${intentos} ${(intentos === 1) ? 'intento' : 'intentos'}`);
      document.getElementById('reiniciar').removeAttribute('disabled');


    } else {
      // El usuario no acerto 
      if (numeroUsuario > numeroSecreto) {
        asignarTextoElemento('p', 'el número secreto es menor');
    } else {
        asignarTextoElemento('p', 'el número secreto es mayor');
      }
      intentos++;
      limpiarCaja();
    }
    return;
}

function limpiarCaja() {
  document.querySelector('#valorUsuario').value = '';
}

function generarNumeroSecreto() {
  let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1;
  
  console.log(numeroGenerado);
  console.log(listaNumerosSorteados);

// Si ya sorteamos todo los número podemos reiniciar el juego 
  if (listaNumerosSorteados.length == numeroMaximo){
    asignarTextoElemento('p', 'Ya se han sorteado todos los números.');
  }else{
    
    if (listaNumerosSorteados.includes(numeroGenerado)) {
    return generarNumeroSecreto();
    } else { 
      listaNumerosSorteados.push(numeroGenerado);
      return numeroGenerado;
    } 
  }
}
function condicionesInicial() {
  asignarTextoElemento('h1','Juego de número secreto');
  asignarTextoElemento('p',`indica un número del 1 al ${numeroMaximo}`);
  numeroSecreto = generarNumeroSecreto();
  intentos = 0;
}

function reiniciarJuego() {
  //Limpiar la caja 
  limpiarCaja();
  // indicar mensaje de intervalo de números
  // crear un numero nuevo
  condicionesInicial();
  // deshabilitar el botón de reiniciar
  document.querySelector('#reiniciar').setAttribute('disabled', true);

}
condicionesInicial();

// Otro Juego
function otroJuego() {
  window.open("juego2.html", "_blank"); 
}
