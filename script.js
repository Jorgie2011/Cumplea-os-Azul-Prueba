// =========================================================
// PARA AZUL · VERSIÓN DE PRUEBA
// TEST_MODE = true deja las siete cartas y el cumpleaños abiertos.
// Para la versión definitiva, cambiarlo a false.
// =========================================================
const TEST_MODE = false;
const RELATIONSHIP_START = "2026-10-25T00:00:00-05:00";
const LIMA_TIME_ZONE = "America/Lima";
const PASSWORD = "25102026";

const letters = [
  {
    day: 7, date: "25 de diciembre de 2026",
    letter: `Ya a una semana, mi amor, de tu cumpleaños. ¡Qué lindo será acompañarte en ese día tan especial y emotivo para vos! Quiero que sepas que, desde que llegaste a mi vida, mi amor, nunca dejas de alegrarla con tus lindas ocurrencias o palabras que me llegan al corazón. Te amo tal y como eres, mi niña. Nunca lo dudes, pues fuiste, eres y serás la niña de mis ojos, mi amada Azul. ¡TE AMO! 💙`,
    poemTitle: "La niña de mis ojos",
    poem: `Desde que llegaste a mi vida,
los días tienen algo especial,
son tus ocurrencias inesperadas
y tus palabras las que los hacen brillar.

Qué bonito es tenerte cerca,
aunque nos separen tantos lugares,
porque hay personas que llegan al alma
sin necesidad de cruzar los mares.

Y entre todas las cosas bonitas
que el destino pudo regalarme,
estás tú, mi querida Azul,
con esa manera tan tuya de alegrarme.

Nunca dudes de lo que significas,
ni de lo mucho que te quiero,
porque ayer, hoy y mañana
seguirás siendo mi pensamiento más sincero.

Y cuando llegue tu día, mi niña,
quiero que recuerdes esta verdad:
fuiste, eres y serás siempre
la niña de mis ojos, mi felicidad.`
  },
  {
    day: 6, date: "26 de diciembre de 2026",
    letter: `¡6 días, mi amor, para tu cumpleaños, mi niña! Te amo más de lo que mis palabras pueden expresar o decirte. Eres única para mí, Azul, nunca lo dudes. Eres esa mujer con la que me casaré en un futuro y formaremos un hogar lleno de amor y fantasías. Quiero que seas la madre de mis hijos, Azul, quiero que me hagas papá porque prometo nunca dejarte de amar o hacerte sufrir. ¡TE AMOOOOOO! 💙`,
    poemTitle: "Nuestro pequeño hogar",
    poem: `A veces cierro los ojos
y me permito imaginar
un futuro donde estés conmigo
y no tenga que despedirme al hablar.

Imagino una casa sencilla,
con nuestras risas por los rincones,
un hogar construido despacito,
con paciencia, sueños e ilusiones.

Quizás no tengamos grandes riquezas,
ni una vida de película al despertar,
pero tendremos algo más bonito:
una razón por la que luchar.

Me imagino caminando contigo,
compartiendo cada amanecer,
y si algún día formamos una familia,
¡qué hermoso sería verte florecer!

No sé qué caminos nos esperan
ni qué nos tendrá preparado el destino,
pero hay un sueño que guardo con cariño:
que algún día podamos llamarnos hogar,
y recorrer juntos el mismo camino.`
  },
  {
    day: 5, date: "27 de diciembre de 2026",
    letter: `5 días antes de tu cumpleaños, mi amor. Aún recuerdo nuestra primera charla. Fuiste tan linda, amable, sincera y bonita conmigo. Eso hizo que mi corazón se fuera contigo y, desde entonces, no paro de pensar en ti, Azul. Eres esa mujer que siempre alegra mis días más tristes con el simple hecho de hablarme o hacerme sentir amado. Te amo tal y como eres, mi amor, por eso te pido que nunca cambies o me dejes, amor, porque yo sin ti no puedo vivir, pues tú eres el oxígeno y el H₂O que necesito para vivir. ¡TE AMO UN CHINGO! 💙`,
    poemTitle: "Desde aquella primera charla",
    poem: `Todavía recuerdo aquella primera charla,
cuando apenas empezábamos a conversar,
no sabía que entre tantas palabras
mi corazón te iba a encontrar.

Fuiste amable sin darte cuenta,
tan sincera en tu manera de ser,
y poco a poco, entre mensajes,
comencé a quererte sin saber por qué.

Desde entonces, apareces en mis pensamientos
en momentos que no puedo explicar,
porque basta una palabra tuya
para que mi día vuelva a mejorar.

Eres mi pequeña coincidencia,
mi respuesta inesperada al azar,
esa persona que llegó sin aviso
y que hoy tanto me importa cuidar.

Dicen que el agua es vida,
que el oxígeno nos permite respirar;
pero tú tienes una química distinta:
la de hacerme sonreír con solo hablar.

Y si algún día olvidas lo especial que eres,
recuerda cómo comenzó esta historia:
con una simple conversación
que terminó ocupando un lugar enorme en mi memoria.`
  },
  {
    day: 4, date: "28 de diciembre de 2026",
    letter: `4 días antes de tu cumpleaños, mi rata, y no puedo parar de pensar en ti, mi amor. No sé qué hiciste para enamorarme en tan poco tiempo, mi amor, que me dejaste loco y completamente tuyo, mi amor. No tengas miedo a perderme, mi amor, pues yo nunca me iré de tu lado, a no ser que tú lo decidas, pues, como te dije, yo quiero casarme contigo, mi Azul. Quiero que seas mi esposa hoy y siempre, mi amor. Nunca olvides eso, porque yo soy capaz de vender todo lo que tengo para estar a tu lado y poder hacerte feliz y mía. ¡TE AMOOOOOO! 💙`,
    poemTitle: "Mi lugar es a tu lado",
    poem: `No sé qué hiciste aquella vez
para quedarte tanto en mi pensamiento,
pero desde que llegaste, Azul,
te convertiste en mi más bonito sentimiento.

No fue necesario conocerte de toda la vida
para comenzar a imaginar un futuro,
pues a veces basta encontrar a alguien
que haga sentir el corazón seguro.

Y quiero que sepas, mi amor,
que no te elijo solamente en los días buenos;
también quiero aprender a comprenderte
cuando el mundo se vuelva menos sereno.

No puedo prometerte que todo será sencillo,
ni que nunca tendremos diferencias,
pero sí que quiero construir contigo
algo que se sostenga con amor y paciencia.

Y si algún día la vida nos permite
compartir el mismo techo y despertar juntos,
quiero mirarte y recordar
que valió la pena recorrer cada segundo.

Porque entre tantos caminos posibles,
hay uno que me gustaría caminar:
el que algún día, si ambos lo elegimos,
nos lleve a un altar.`
  },
  {
    day: 3, date: "29 de diciembre de 2026",
    letter: `3 días antes de tu cumpleaños, mi niña bonita, mi princesa, mi ratita, mi mugrosa, mi amor, mi esposa, mi todo. Y quiero hacerte saber cuánto me gustas y cuánto te amo, porque siempre lo haré, mi amor, hasta el día que mi corazón deje de latir, pues mi corazón ya no me pertenece hace mucho, pues decidió irse a tu lado el día que se sintió amado y querido por alguien como tú, mi amor. Todo de mí es tuyo, nunca lo olvides, y si es necesario donarte mi corazón para que vivas, yo lo haría sin pensarlo dos veces, mi amor, pues te amo y prefiero verte vivir a vivir sin ti, mi amor. Te amo muy en serio, mi amor. Nunca lo dudes, que si dudas estaré aquí para desglosar tus dudas y demostrarte mi amor. ¡TE AMOOOOOOOOOOOOOOO! 💙`,
    poemTitle: "Mi corazón te encontró",
    poem: `Mi princesa, mi ratita,
mi mugrosa de dulce corazón,
qué difícil es explicar con palabras
todo lo que provocas en mi interior.

No sé en qué momento sucedió,
ni cuándo comenzó esta sensación,
pero un día miré hacia dentro
y descubrí que te había elegido mi corazón.

Desde entonces guardo tus palabras,
tus ocurrencias y tu forma de querer,
porque hasta los detalles más pequeños
se vuelven recuerdos que quiero proteger.

No existe poema suficiente
para contar todo lo que siento por ti,
pero escribiría miles de versos
si con ellos lograra hacerte sonreír.

Y cuando aparezcan las dudas,
cuando no encuentres cómo entender
todo este cariño que te tengo,
déjame demostrártelo una y otra vez.

Porque quererte no es solamente decirlo,
ni repetirlo hasta perder la voz;
es cuidarte, escucharte y elegirte
con cada pequeño acto de amor.`
  },
  {
    day: 2, date: "30 de diciembre de 2026",
    letter: `2 días antes de tu cumpleaños, mi amor, y no puedo creer que tú seas mía o formes parte de mi vida. Te amo tanto que tengo miedo de perderte, mi amor. Ese miedo crece y crece cada que te hago enojar o te hago sentir mal, pues de ti proviene mi felicidad y lo sabes. Prefiero mil veces que seas tú mi única mujer a intentar amar a otra de la misma manera en la que te amo a vos, pues ya mi corazón te pertenece y no quiere volver conmigo, pues tú te adueñaste de él. Esta vida que llevo ahora parece un sueño de lo tan perfecta que es contigo, mi amor. Te amo un chingo y lo sabes, mi Azul, mi ratita, mi todooooooooooooo. ¡TE AMOOOOOOOOOOOOO! 💙`,
    poemTitle: "Aunque a veces tenga miedo",
    poem: `Hay algo que quiero confesarte,
algo que a veces guardo en mi interior:
me asusta pensar que algún día
podamos alejarnos tú y yo.

Quizás sea porque te quiero tanto,
porque eres importante para mí,
que hasta en los pequeños desacuerdos
me preocupa que te puedas ir.

Pero quiero aprender a quererte mejor,
sin convertir mis miedos en cadenas,
comprendiendo que el amor también necesita
confianza, paciencia y manos sinceras.

No quiero buscar en otras personas
lo que encontré al conocerte a ti,
porque lo que siento es diferente,
y contigo quiero seguir construyendo mi porvenir.

Y aunque a veces no sepa expresarme,
aunque alguna palabra pueda fallar,
quiero que nunca confundas mis errores
con las ganas que tengo de mejorar.

No eres solamente un sueño bonito,
eres alguien a quien quiero cuidar;
y entre todas las cosas que deseo,
una es que nunca nos falte la voluntad
de volver a elegirnos y conversar.`
  },
  {
    day: 1, date: "31 de diciembre de 2026",
    letter: `1 día antes de tu cumpleaños, mi amor. Dios, ¡qué rápido pasa el tiempo! Demasiado rápido, y es muy bonito compartir ese tiempo a tu lado, mi amor. Si el tiempo me lo permite, podré vivir una vida a tu lado, mi amor, una vida simple o quizás modesta, pero a tu lado. Quizás nos falte dinero, estabilidad o bienes materiales, pero lo que no nos faltará será amor. Nunca nos faltará eso, mi amor. Te prometo que todos los días te haré sentir amada, mi amor, y única, pues no me gusta ni me gustará el desinterés, pues quiero demostrarte cuánto te amo de la manera más sincera, mi Azul. Eres mi ratita pequeña y por eso te amo mucho, mi niña. ¡TE AMOOOOOO, HERMOSA MÍA, AMOR DE MIS AMORES! 💙`,
    poemTitle: "Una vida contigo",
    poem: `Qué rápido pasa el tiempo, mi amor,
mañana será un día especial,
y mientras los minutos siguen corriendo,
yo solo pienso en lo bonito que es verte llegar.

No necesito una vida perfecta,
ni una casa llena de lujos al despertar;
me basta imaginar una vida contigo,
con pequeños momentos que podamos recordar.

Quizás algún día falte dinero,
quizás nos cueste algún sueño alcanzar,
pero quiero que nunca falten las ganas
de tomarnos de la mano y continuar.

Quiero los días sencillos contigo,
las conversaciones antes de dormir,
las risas por cualquier tontería,
y hasta esos momentos en que no sepamos qué decir.

Quiero demostrarte con detalles
que nunca eres alguien más en mi vida,
que mereces un amor sincero,
uno que te escuche, te cuide y te elija.

Y si el tiempo nos concede muchos años,
quiero que podamos mirar hacia atrás
y descubrir que, entre tantos caminos,
construimos uno que nos hizo felices de verdad.`
  }
];

const birthday = {
  letter: `Es el día, mi amor, tu día. Aquel día en el que Dios permitió tu nacimiento y le dio a tus padres una felicidad única y eterna. ¡Feliz cumpleaños, mi amor bello, mi princesa! Hoy, en este día tan especial, te quiero recordar cuán especial eres para mí, amor de mi alma. Le agradezco con mi corazón a Dios por darte la vida, mi cielo, por permitirle nacer a la que en un futuro será mi esposa y mujer de mi vida. No sé qué hice para merecerte, mi amor, o qué hicimos ambos para encontrarnos, pero quiero que sepas que te amo con mi alma, vida y corazón. Ojalá y deseo que hoy sea tu día, mi amor. De verdad te deseo todo lo mejor de la vida y que no llores en tu día. Este regalo fue hecho por mí, mi amor, por el hombre que siempre te amará con su alma, vida y corazón, pues gracias a ti yo soy feliz y basta con un «te amo» para dejarme embobado, mi amor. Que la pases bien y te mando un millón de besos, mi amor.`,
  signature: `TU NOVIO Y ESPOSO QUE TE AMÓ, AMA Y AMARÁ: JORGE-XD+9💙A`,
  poemTitle: "El regalo más bonito fue encontrarte",
  poem: `Hoy el cielo parece distinto,
hoy las estrellas brillan un poquito más,
porque un día como este, hace algunos años,
la vida decidió regalarte al mundo
y, sin saberlo, también me preparó
el regalo que algún día iba a encontrar.

No sé qué hice para merecerte,
ni qué caminos tuvimos que recorrer
para que dos vidas tan distintas
pudieran algún día coincidir.

Pero si existe algo por lo que agradecerle a Dios,
es por haber permitido que nacieras
y que, entre millones de personas,
mis ojos y mi corazón te encontraran a ti.

Feliz cumpleaños, mi princesa,
mi niña bonita, mi amada Azul.
Hoy no quiero regalarte solamente palabras,
quiero dejarte un pedacito de mi corazón
en cada verso que escribo para ti.

Ojalá pudiera estar a tu lado,
mirarte a los ojos al despertar,
ser quien te dé el primer abrazo
y quien te recuerde lo especial que eres
cuando el día apenas comienza a caminar.

Quisiera que nunca te faltaran motivos para sonreír,
que la tristeza no encontrara lugar en tu día,
que la vida te devolviera multiplicada
toda la felicidad que tú me regalas
con una palabra, una ocurrencia o un simple «te amo».

Porque no sabes cuánto significas para mí,
ni cuánto puede cambiar mi mundo
con tan solo saber que estás ahí.
A veces no necesito grandes promesas,
me basta leerte, escucharte,
y recordar que tengo la dicha de quererte.

Y si algún día la vida nos concede
todo aquello que soñamos construir,
quiero celebrar muchos cumpleaños contigo,
ver cómo pasan los años
y seguir encontrando en tu mirada
a la misma niña que me hizo feliz.

Quiero una vida contigo, Azul,
de esas que no necesitan ser perfectas,
con días soleados y otros complicados,
con sueños por cumplir y metas por alcanzar,
pero con dos corazones que aprendan
a cuidarse, comprenderse y caminar.

Hoy cumples un año más de vida,
pero yo celebro algo mucho mayor:
celebro que existas, que seas tú,
que hayas llegado a mi historia
y que me hayas enseñado
una forma tan bonita de sentir amor.

Y cuando termines de leer estos versos,
quiero que recuerdes algo, mi cielo:
este regalo no fue hecho por alguien perfecto,
fue hecho por un muchacho que te ama,
que piensa en ti incluso en la distancia
y que puso un poquito de su alma
en cada detalle para verte feliz.

Feliz cumpleaños, mi amor de mi alma.
Que Dios cuide tus pasos, tus sueños y tu corazón.
Y que, si el futuro nos permite escribir más capítulos,
pueda estar presente en muchos de ellos,
no solamente como quien te dice que te ama,
sino como quien te lo demuestra cada día.

Porque antes de que yo pudiera llamarte mi amor,
ya eras una bendición para alguien;
y hoy, aunque no estuve en el día en que naciste,
agradezco infinitamente que hayas nacido.

Te amo con mi alma, mi vida y mi corazón,
hoy, mañana y en cada cumpleaños que venga.

De tu novio, el muchacho que tuvo la suerte de encontrarte,
y que sueña con ser algún día tu esposo:`,
  finalSignature: "JORGE-XD+9. ❤️"
};

const $ = (selector) => document.querySelector(selector);
const gate = $("#gate"), home = $("#home"), letterView = $("#letter-view"), birthdayView = $("#birthday-view");
const passwordDisplay = $("#password-display"), gateMessage = $("#gate-message");
const audioMain = $("#audio-main"), audioLetters = $("#audio-letters"), audioBirthday = $("#audio-birthday");
const audios = [audioMain, audioLetters, audioBirthday];
audios.forEach(audio => { audio.volume = 0.85; });
let passwordInput = "";
let isPlaying = false;
let currentScreen = "gate";
let toastTimer;

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
}
function updatePasswordDisplay() {
  const digits = passwordInput.padEnd(8, "_");
  passwordDisplay.textContent = `${digits.slice(0,2)}/${digits.slice(2,4)}/${digits.slice(4,8)}`;
}
function enterPassword() {
  if (passwordInput === PASSWORD) {
    gate.classList.add("hidden");
    const flowerLayer = $("#flower-transition");
    flowerLayer.classList.remove("hidden");
    createFlowers();
    currentScreen = "transition";
    setTimeout(() => {
      flowerLayer.classList.add("hidden");
      home.classList.remove("hidden");
      currentScreen = "home";
      setMusicTrack("main");
      renderLetters();
      updateCounter();
      updateBirthdayStatus();
    }, 3800);
    updateCardCountdowns();
  } else {
    gateMessage.textContent = "Esa no es nuestra fecha. Inténtalo otra vez.";
    passwordInput = "";
    updatePasswordDisplay();
  }
}
document.querySelectorAll(".key").forEach(button => {
  button.addEventListener("click", () => {
    const key = button.dataset.key;
    if (key === "clear") {
      passwordInput = passwordInput.slice(0,-1);
      gateMessage.textContent = "Nuestra fecha: 25/10/2026";
    } else if (key === "enter") {
      enterPassword();
    } else if (passwordInput.length < 8) {
      passwordInput += key;
      if (passwordInput.length === 8) enterPassword();
    }
    updatePasswordDisplay();
  });
});
document.addEventListener("keydown", event => {
  if (currentScreen !== "gate") return;
  if (/^[0-9]$/.test(event.key) && passwordInput.length < 8) {
    passwordInput += event.key;
    updatePasswordDisplay();
    if (passwordInput.length === 8) enterPassword();
  } else if (event.key === "Backspace") {
    passwordInput = passwordInput.slice(0,-1);
    updatePasswordDisplay();
  } else if (event.key === "Enter") enterPassword();
});

function isUnlocked(letter) {
  if (TEST_MODE) return true;
  const unlockDate = new Date(`2026-12-${String(32-letter.day).padStart(2,"0")}T00:00:00-05:00`);
  return Date.now() >= unlockDate.getTime();
}
function renderLetters() {
  const grid = $("#letters-grid");
  grid.innerHTML = "";
  letters.forEach(letter => {
    const unlocked = isUnlocked(letter);
    const tile = document.createElement("button");
    tile.className = "letter-tile";
    tile.disabled = !unlocked;
    const targetISO = `2026-12-${String(32-letter.day).padStart(2,"0")}T00:00:00-05:00`;
    tile.innerHTML = `<span class="tile-flower">${unlocked ? "✿" : "✧"}</span><span class="tile-day">Día ${letter.day}</span><span class="tile-date">${letter.date}</span><span class="tile-state">${unlocked ? "Abrir carta" : "Cerrada"}</span>${unlocked ? "" : `<span class="tile-countdown" data-target="${targetISO}"></span>`}`;
    tile.addEventListener("click", () => unlocked ? openLetter(letter) : showToast(`Esta carta se abre el ${letter.date}.`));
    grid.appendChild(tile);
  });
  const birthdayUnlocked = TEST_MODE || Date.now() >= new Date("2027-01-01T00:00:00-05:00").getTime();
  $("#birthday-open").disabled = !birthdayUnlocked;
}
function escapeHTML(value) {
  return value.replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
}
function openLetter(letter) {
  $("#letter-content").innerHTML = `
    <h2>Día ${letter.day}</h2>
    <div class="letter-text">${escapeHTML(letter.letter)}</div>
    <div class="poem-divider">✧　🌷　✧</div>
    <h3 class="poem-title">${escapeHTML(letter.poemTitle)}</h3>
    <div class="poem-text">${escapeHTML(letter.poem)}</div>`;
  home.classList.add("hidden");
  letterView.classList.remove("hidden");
  currentScreen = "letter";
  setMusicTrack("letters");
  window.scrollTo(0,0);
}
function openBirthday() {
  const unlocked = TEST_MODE || Date.now() >= new Date("2027-01-01T00:00:00-05:00").getTime();
  if (!unlocked) return showToast("Esta sorpresa se abrirá el 1 de enero de 2027.");
  $("#birthday-content").innerHTML = `
    <h2>Feliz cumpleaños, Azul</h2>
    <div class="letter-text">${escapeHTML(birthday.letter)}</div>
    <div class="signature">${escapeHTML(birthday.signature)}</div>
    <div class="poem-divider">♡　✧　♡</div>
    <h3 class="poem-title">${escapeHTML(birthday.poemTitle)}</h3>
    <div class="poem-text">${escapeHTML(birthday.poem)}</div>
    <div class="signature">${escapeHTML(birthday.finalSignature)}</div>`;
  home.classList.add("hidden");
  birthdayView.classList.remove("hidden");
  currentScreen = "birthday";
  setMusicTrack("birthday");
  createHearts();
  window.scrollTo(0,0);
}
$("#birthday-open").addEventListener("click", openBirthday);
function goBack() {
  letterView.classList.add("hidden");
  birthdayView.classList.add("hidden");
  home.classList.remove("hidden");
  currentScreen = "home";
  setMusicTrack("main");
  window.scrollTo(0,0);
}
document.querySelectorAll("[data-back]").forEach(button => button.addEventListener("click", goBack));

let musicSwitchToken = 0;
function fadeVolume(audio, from, to, duration = 550) {
  return new Promise(resolve => {
    const steps = 18;
    const interval = duration / steps;
    let step = 0;
    audio.volume = from;
    const timer = setInterval(() => {
      step++;
      audio.volume = Math.max(0, Math.min(1, from + (to-from)*(step/steps)));
      if (step >= steps) {
        clearInterval(timer);
        resolve();
      }
    }, interval);
  });
}
async function setMusicTrack(which) {
  const target = which === "letters" ? audioLetters : which === "birthday" ? audioBirthday : audioMain;
  const token = ++musicSwitchToken;
  if (!isPlaying) {
    audios.forEach(audio => audio.pause());
    updateMusicButton();
    return;
  }
  const others = audios.filter(audio => audio !== target && !audio.paused);
  await Promise.all(others.map(audio => fadeVolume(audio, audio.volume, 0, 420)));
  if (token !== musicSwitchToken) return;
  others.forEach(audio => { audio.pause(); audio.volume = 0.85; });
  try {
    if (target.paused) {
      target.volume = 0;
      await target.play();
      if (token !== musicSwitchToken) { target.pause(); return; }
      await fadeVolume(target, 0, 0.85, 600);
    }
  } catch (error) {
    isPlaying = false;
    showToast("Pulsa Música para iniciar la reproducción.");
  }
  updateMusicButton();
}
function activeAudio() {
  if (currentScreen === "letter") return audioLetters;
  if (currentScreen === "birthday") return audioBirthday;
  return audioMain;
}
function updateMusicButton() {
  $("#music-icon").textContent = isPlaying ? "Ⅱ" : "▶";
  $("#music-label").textContent = isPlaying ? "Pausar" : "Música";
  $("#music-toggle").setAttribute("aria-label", isPlaying ? "Pausar música" : "Reproducir música");
}
$("#music-toggle").addEventListener("click", async () => {
  const audio = activeAudio();
  if (isPlaying) {
    isPlaying = false;
    const token = ++musicSwitchToken;
    await Promise.all(audios.filter(item => !item.paused).map(item => fadeVolume(item, item.volume, 0, 350)));
    if (token === musicSwitchToken) audios.forEach(item => { item.pause(); item.volume = 0.85; });
  } else {
    audios.forEach(item => { if (item !== audio) item.pause(); });
    try {
      audio.volume = 0;
      await audio.play();
      isPlaying = true;
      await fadeVolume(audio, 0, 0.85, 600);
  } catch (error) {
    isPlaying = false;
    console.error("ERROR DE AUDIO:", error);
    showToast("Error: " + error.name + " - " + error.message);
  }
  }
  updateMusicButton();
});

function updateCardCountdowns() {
  document.querySelectorAll(".tile-countdown").forEach(node => {
    const remaining = Math.max(0, new Date(node.dataset.target).getTime() - Date.now());
    const days = Math.floor(remaining / 86400000);
    const hours = Math.floor((remaining % 86400000) / 3600000);
    const minutes = Math.floor((remaining % 3600000) / 60000);
    const seconds = Math.floor((remaining % 60000) / 1000);
    node.textContent = `${days}d ${String(hours).padStart(2,"0")}:${String(minutes).padStart(2,"0")}:${String(seconds).padStart(2,"0")}`;
  });
}
function updateCounter() {
  const start = new Date(RELATIONSHIP_START).getTime();
  const now = Date.now();
  const elapsed = Math.max(0, now-start);
  const days = Math.floor(elapsed / 86400000);
  const hours = Math.floor((elapsed % 86400000) / 3600000);
  const minutes = Math.floor((elapsed % 3600000) / 60000);
  const seconds = Math.floor((elapsed % 60000) / 1000);
  $("#relationship-counter").textContent = `${days} días · ${String(hours).padStart(2,"0")}:${String(minutes).padStart(2,"0")}:${String(seconds).padStart(2,"0")}`;
}
function limaDateParts() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: LIMA_TIME_ZONE, year:"numeric", month:"2-digit", day:"2-digit",
    hour:"2-digit", minute:"2-digit", second:"2-digit", hourCycle:"h23"
  }).formatToParts(new Date());
  return Object.fromEntries(parts.filter(p => p.type !== "literal").map(p => [p.type,p.value]));
}
function updateBirthdayStatus() {
  const now = limaDateParts();
  const birthdayMoment = new Date("2027-01-01T00:00:00-05:00").getTime();
  const unlocked = TEST_MODE || Date.now() >= birthdayMoment;
  const status = $("#birthday-status");
  const button = $("#birthday-open");
  if (unlocked) {
    status.textContent = TEST_MODE ? "Disponible en esta versión de prueba." : "¡Llegó tu día! Tu sorpresa está lista.";
    button.textContent = "Leer más";
    button.disabled = false;
  } else {
    status.textContent = "Se desbloqueará el 1 de enero de 2027.";
    button.textContent = "Aún no";
    button.disabled = true;
  }
}

function createFlowers() {
  const layer = $("#flower-transition");
  layer.innerHTML = "";
  const flowers = ["✿","❀","✾","❁","✽"];
  const colors = ["#8fcaff","#b8ddff","#6eaef2","#d0e8ff","#719ee8"];
  for (let i=0;i<76;i++) {
    const flower = document.createElement("span");
    flower.className = "blue-flower";
    flower.textContent = flowers[i % flowers.length];
    flower.style.setProperty("--x", `${(i*47)%100}%`);
    flower.style.setProperty("--s", `${18+(i%5)*8}px`);
    flower.style.setProperty("--c", colors[i % colors.length]);
    flower.style.setProperty("--t", `${2.4+(i%7)*.35}s`);
    flower.style.setProperty("--d", `${(i%12)*.09}s`);
    flower.style.setProperty("--drift", `${(i%2 ? 1 : -1)*(20+(i%6)*13)}px`);
    layer.appendChild(flower);
  }
}
function createHearts() {
  const layer = $("#heart-rain");
  if (layer.dataset.ready) return;
  layer.dataset.ready = "true";
  const symbols = ["♡","ღ","♡","♥"];
  for (let i=0;i<38;i++) {
    const heart = document.createElement("span");
    heart.className = "rain-heart";
    heart.textContent = symbols[i % symbols.length];
    heart.style.setProperty("--left", `${(i*37)%100}%`);
    heart.style.setProperty("--size", `${15+(i%5)*7}px`);
    heart.style.setProperty("--duration", `${9+(i%8)*1.7}s`);
    heart.style.setProperty("--delay", `${-(i%13)*1.4}s`);
    layer.appendChild(heart);
  }
}
setInterval(() => {
  if (currentScreen === "home") {
    updateCounter();
    updateBirthdayStatus();
    updateCardCountdowns();
    if (!TEST_MODE) renderLetters();
  }
},1000);
updatePasswordDisplay();
updateMusicButton();
