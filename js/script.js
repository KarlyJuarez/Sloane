// inicialiar para los iconos de lucide //




         // testimonio activo del carrusel


document.addEventListener("DOMContentLoaded", () => {
  // inicializar íconos de Lucide
  if (window.lucide) {
    lucide.createIcons();
  }});


  // reproducir video
// Selecciona todas las tarjetas que contienen un video.
const videoCards = document.querySelectorAll('[data-video-card]');




// Detecta si el dispositivo dispone de ratón/trackpad y puede usar hover.
const hoverAvailable = window.matchMedia('(hover: hover) and (pointer: fine)');




/**
Actualiza el texto, el icono y los atributos accesibles del botón.
@param {HTMLElement} card - Tarjeta que contiene el video.
@param {boolean} isPlaying - Indica si el video se está reproduciendo.
 */
function updateVideoButton(card, isPlaying) {
  const toggleButton = card.querySelector('[data-video-toggle]');
  const toggleText = card.querySelector('[data-toggle-text]');
  const toggleIcon = card.querySelector('[data-toggle-icon]');




  if (!toggleButton || !toggleText || !toggleIcon) return;




  toggleButton.setAttribute('aria-pressed', String(isPlaying));
  toggleButton.setAttribute(
    'aria-label',
    isPlaying ? 'Pausar video' : 'Reproducir video'
  );




  toggleText.textContent = isPlaying ? 'Pausar video' : 'Reproducir video';
  toggleIcon.textContent = isPlaying ? 'Ⅱ' : '▶';
}




/**
Reproduce el video de una tarjeta.
play() devuelve una promesa; se captura el error por si el navegador
bloquea la reproducción automática.
@param {HTMLElement} card - Tarjeta del video.
 */
async function playCardVideo(card) {
  const video = card.querySelector('[data-hover-video]');
  if (!video) return;




  try {
    // El video está silenciado para permitir la reproducción automática.
    video.muted = true;
    await video.play();
    card.classList.add('is-playing');
    updateVideoButton(card, true);
  } catch (error) {
    // Si el navegador no permite reproducirlo, se conserva el estado visual.
    console.warn('No se pudo iniciar el video:', error);
    updateVideoButton(card, false);
  }
}




/**
Pausa el video y lo devuelve al primer fotograma.
@param {HTMLElement} card - Tarjeta del video.
 */
function pauseCardVideo(card) {
  const video = card.querySelector('[data-hover-video]');
  if (!video) return;




  video.pause();




  // Volver al inicio permite que el video arranque desde el principio
  // cada vez que el usuario vuelva a pasar el cursor por encima.
  try {
    video.currentTime = 0;
  } catch (error) {
    // Algunos navegadores pueden no permitir cambiar currentTime antes
    // de que los metadatos del video estén disponibles.
  }




  card.classList.remove('is-playing');
  updateVideoButton(card, false);
}




// Configuración individual de cada tarjeta de video.
videoCards.forEach((card) => {
  const video = card.querySelector('[data-hover-video]');
  const toggleButton = card.querySelector('[data-video-toggle]');




  if (!video) return;




  // Estado inicial del botón.
  updateVideoButton(card, false);




  // En computadoras: comenzar al entrar con el cursor.
  card.addEventListener('pointerenter', (event) => {
    if (hoverAvailable.matches && event.pointerType === 'mouse') {
      playCardVideo(card);
    }
  });




  // En computadoras: pausar al salir de la tarjeta.
  card.addEventListener('pointerleave', (event) => {
    if (hoverAvailable.matches && event.pointerType === 'mouse') {
      pauseCardVideo(card);
    }
  });




  // En celular/tablet: el botón permite iniciar y pausar el video con un toque.
  if (toggleButton) {
    toggleButton.addEventListener('click', () => {
      if (video.paused) {
        playCardVideo(card);
      } else {
        video.pause();
        card.classList.remove('is-playing');
        updateVideoButton(card, false);
      }
    });
  }




  // Si el video termina por alguna razón, sincroniza el control.
  video.addEventListener('pause', () => {
    if (video.currentTime > 0 && !hoverAvailable.matches) {
      card.classList.remove('is-playing');
      updateVideoButton(card, false);
    }
  });
});

// MENU DE SLOANE MAQUILLAJE //
const xxx = [
    {
      id: 1,
      nombre: "Second Skin | Base de maquillaje",
      categoria: "MAQUILLAJE",
      Image:"img/MAKE UP 1.jpg",
      etiqueta: "Bases",
      descripcion: "Base líquida de textura sedosa, cobertura modulable y acabado natural luminoso.",
      precio: 799
    },
    {
      id: 2,
      nombre: "Velvet Voile | Polvo compacto",
      categoria: "MAQUILLAJE",
      Image:"img/MAKE UP 2.jpn"
      etiqueta: "Polvos",
      descripcion: "Textura ultrasuave con un delicado acabado mate y aterciopelado.",
      precio: 699
    },
    {
      id: 3,
      nombre: "Rose Élixir | Rubor",
      categoria: "MAQUILLAJE",
      Image:"img/MAKE UP 3.jpn"
      etiqueta: "Rubores",
      descripcion: "Un delicado velo de color rosado con un refinado acabado satinado.",
      precio: 599
    },
    {
      id: 4,
      nombre: "Noir Essence | Máscara de pestañas",
      categoria: "MAQUILLAJE",
      Image:"img/MAKE UP 4.jpn"
      etiqueta: "Pestañas",
      descripcion: "Pigmentación intensa, volumen y definición en cada aplicación.",
      precio: 499
    },
    {
      id: 5,
      nombre: "Crystal Lumière | Gloss",
      categoria: "MAUILLAJE",
      Image:"img/MAKE UP 5.jpn"
      etiqueta: "Labiales",
      descripcion: "Brillo envolvente de textura ligera y un sofisticado velo de color",
      precio: 399
    },
    {
      id: 6,
      nombre: "Soleil Doré | Bronceador",
      categoria: "MAQUILLAJE",
      Image:"img/MAKE UP 6.jpn"
      etiqueta: "Bronceadores",
      descripcion: "Pigmentos cálidos y luminosos inspirados en los reflejos del sol.",
      precio: 599
    },
    {
      id: 7,
      nombre: "Limonada de Coco",
      categoria: "bebidas",
      etiqueta: "Bebidas",
      descripcion: "Refrescante limonada natural cremosa preparada al momento.",
      precio: 60
    },
    {
      id: 8,
      nombre: "Malteada de Vainilla",
      categoria: "bebidas",
      etiqueta: "Bebidas",
      descripcion: "Helado artesanal batido con crema chantilly.",
      precio: 85
    }
  ];