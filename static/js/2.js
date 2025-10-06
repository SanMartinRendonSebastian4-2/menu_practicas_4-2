// Visor / Lightbox
const visor = document.getElementById('visor'); 
const visorImg = document.getElementById("visorImg"); 
const btnClose = document.getElementById("closeVisor"); 
const btnPrev = document.getElementById("prevVisor"); 
const btnNext = document.getElementById("nextVisor"); 

// Recolectamos todas las imágenes clicables de las 3 galerías
const allGalleries = [...document.querySelectorAll('.galeria')]; 
const images = allGalleries.flatMap(g => [...g.querySelectorAll('img')]); 
let currentIndex = -1; // Índice de la imagen actual

// Abrir y Cerrar (Ya lo tenías en tu primera imagen)
function openVisor(index) {
    if (index < 0 || index >= images.length) return;
    currentIndex = index;
    visorImg.src = images[currentIndex].src;
    visor.classList.add('open');
    visor.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden'; 
}
function closeVisor() { 
    visor.classList.remove('open');
    visor.setAttribute('aria-hidden', 'true');
    visorImg.removeAttribute("src"); 
    document.body.style.overflow = 'auto'; 
}