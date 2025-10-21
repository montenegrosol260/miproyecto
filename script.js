async function obtenerPersonaje() {
    try {
        console.log('Iniciando solicitud a la API...');
        const response = await fetch('https://thesimpsonsapi.com/api/characters?page=1');
        if (!response.ok) {
            throw new Error(`Error: ${response.status} - ${response.statusText}`);
        }
        const data = await response.json();
        console.log('Datos de la página:', data); // Depuración

        // Seleccionar un personaje aleatorio de los results
        const personajes = data.results;
        if (!personajes || personajes.length === 0) {
            throw new Error('No se encontraron personajes en la respuesta');
        }
        const personajeAleatorio = personajes[Math.floor(Math.random() * personajes.length)];
        console.log('Personaje aleatorio seleccionado:', personajeAleatorio); // Depuración

        // Construir la URL de la imagen usando portrait_path con múltiples bases
        const baseUrls = [
            `https://thesimpsonsapi.com/assets/characters${personajeAleatorio.portrait_path}`,
            `https://thesimpsonsapi.com/character${personajeAleatorio.portrait_path}`,
            'https://via.placeholder.com/150?text=' + encodeURIComponent(personajeAleatorio.name || 'Simpson')
        ];
        let imagenSrc = baseUrls[0]; // Primera opción
        console.log('URL de la imagen generada:', imagenSrc); // Depuración
        
        
        // Renderizamos los datos en la página
        document.getElementById('nombre').textContent = personajeAleatorio.name || 'Personaje desconocido';
        document.getElementById('imagen').src = imagenSrc;
        document.getElementById('imagen').alt = `Imagen de ${personajeAleatorio.name || 'un personaje desconocido'}`;
        document.getElementById('descripcion').textContent = personajeAleatorio.description || 'No hay descripción disponible';
        document.getElementById('genero').textContent = `Género: ${personajeAleatorio.gender || 'No especificado'}`;
        document.getElementById('ocupacion').textContent = `Ocupación: ${personajeAleatorio.occupation || 'No especificada'}`;
        document.getElementById('frases').textContent = personajeAleatorio.phrases && personajeAleatorio.phrases.length > 0 
            ? `Frases: ${personajeAleatorio.phrases.join(', ')}` 
            : 'No hay frases disponibles';
        document.getElementById('estado').textContent = `Estado: ${personajeAleatorio.status || 'No especificado'}`;

        // Manejador de errores para la imagen (si falla, prueba la siguiente URL o placeholder)
        document.getElementById('imagen').onerror = function() {
            console.log('La imagen no se pudo cargar, probando siguiente URL');
            let currentIndex = baseUrls.indexOf(this.src);
            if (currentIndex < baseUrls.length - 1) {
                this.src = baseUrls[currentIndex + 1]; // Prueba la siguiente
            } else {
                this.src = baseUrls[baseUrls.length - 1]; // Último fallback
                this.alt = 'Imagen no disponible para ' + (personajeAleatorio.name || 'el personaje');
            }
        };
    } catch (error) {
        console.error('Error al obtener el personaje:', error);
        alert('Hubo un error al cargar el personaje: ' + error.message);
    }
}