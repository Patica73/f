/* ===== ETAPA 2: LA LLAMADA DE PEPITO ===== */

/* CAMBIA AQUÍ lo que dice Pepito (una frase por línea) */
var FRASES = [
  "¡Holaaa, Eva! Soy Pepito.",
  "Perdona que corte la validación...",
  "Es que hay un problemilla con tu entrada.",
  "Para recuperarla tienes que ayudarme.",
  "Mira debajo de tu almohada."
];
var SEGUNDOS_POR_FRASE = 3;              // súbelo o bájalo según tu audio
var AUDIO_VOZ = "assets/voz-pepito.mp3"; // tu grabación (opcional)

function iniciarLlamada(){
  var voz = new Audio(AUDIO_VOZ);
  var sinVoz = voz.play();               // se lanza con el toque de "Coger" (necesario en iPhone)
  if(sinVoz){ sinVoz.catch(function(){}); }

  var estilo = document.createElement('style');
  estilo.textContent =
    '.llamada{position:absolute;inset:0;z-index:30;display:flex;flex-direction:column;align-items:center;'+
    'padding:60px 26px 40px;text-align:center;color:#fff;background:linear-gradient(180deg,#24509f,#142f68);animation:in .4s ease both}'+
    '.llamada img{width:130px;height:130px;border-radius:50%;object-fit:cover;border:3px solid #fff}'+
    '.llamada h2{font:400 56px/1 var(--script);margin-top:18px}'+
    '.llamada .reloj{font-weight:700;opacity:.8;margin-top:6px}'+
    '.llamada .frase{font-weight:600;font-size:21px;line-height:1.45;margin:auto 0;max-width:20ch}'+
    '.llamada button{border:0;border-radius:999px;padding:17px 34px;background:#d92a1c;color:#fff;'+
    'font:800 13px/1 var(--sans);letter-spacing:.14em;text-transform:uppercase;cursor:pointer}';
  document.head.appendChild(estilo);

  var p = document.createElement('section');
  p.className = 'llamada';
  p.innerHTML =
    '<img src="assets/pepito.png" alt="Pepito">'+
    '<h2>Pepito</h2><div class="reloj">00:00</div>'+
    '<p class="frase" aria-live="polite"></p>'+
    '<button type="button" hidden>Colgar</button>';
  document.getElementById('app').appendChild(p);

  var frase = p.querySelector('.frase');
  var reloj = p.querySelector('.reloj');
  var boton = p.querySelector('button');
  var segundos = 0, i = 0;
  frase.textContent = FRASES[0];

  var cron = setInterval(function(){
    segundos++;
    reloj.textContent = String(Math.floor(segundos/60)).padStart(2,'0') + ':' + String(segundos%60).padStart(2,'0');
    if(segundos % SEGUNDOS_POR_FRASE === 0 && i < FRASES.length - 1){
      frase.textContent = FRASES[++i];
      if(i === FRASES.length - 1){ boton.hidden = false; }
    }
  }, 1000);

  boton.addEventListener('click', function(){
    clearInterval(cron);
    voz.pause();
    boton.hidden = true;
    reloj.textContent = 'Llamada finalizada';
    frase.textContent = 'Pista: ' + FRASES[FRASES.length - 1];
  });
}
