const audio = document.getElementById('musica');
const boton = document.getElementById('play');
const clave = 'cumpleRossPlaying';

boton.addEventListener('click', async () => {
  try {
    if (audio.paused) {
      await audio.play();
      boton.textContent = 'Ⅱ';
      sessionStorage.setItem(clave, 'si');
    } else {
      audio.pause();
      boton.textContent = '▶';
      sessionStorage.setItem(clave, 'no');
    }
  } catch (e) {
    alert('Agrega el archivo musica/cumpleanos.mp3 para escuchar la canción.');
  }
});

// Si la persona ya inició la música, intenta mantenerla al cambiar de página.
if (sessionStorage.getItem(clave) === 'si') {
  audio.play().then(() => boton.textContent = 'Ⅱ').catch(() => {});
}
