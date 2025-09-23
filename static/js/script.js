function mostrarTareas(mes) {
    const tareas = {
        septiembre: [
            { texto: 'Html - Css - Js Audio', url: 'Https://misitio.com/ej-1' },
            { texto: 'Html - Css - Js Video', url: 'Https://misitio.com/ej-2' },
        ],
        octubre: [
            { texto: 'Html - Css - Js Multiples Imagenes', url: 'Https://misitio.com/ej-3' },
            { texto: 'Html - Css - Js Combinacion objetos', url: 'Https://misitio.com/ej-4' },
        ],
        noviembre: [
            { texto: 'Html - Css - Js Responsivos', url: 'Https://misitio.com/ej-5' },
            { texto: 'Html - Css - Js Animaciones', url: 'Https://misitio.com/ej-6' },
        ]
    };

    const lista = document.getElementById('lista-tareas');
    lista.innerHTML = '';
    lista.classList.add('oculto');

    tareas[mes].forEach(tarea => {
        const li = document.createElement('li');
        li.innerHTML = <a href="${tarea.url}" target="_blank">${tarea.texto}</a>;
        lista.appendChild(li);
    });
    lista.classList.remove('oculto');
};

function mostrarMensaje(){
    const comentario = document.getElementById('comentario').value;
    if (comentario) {
    alert('por favor, escribe un comentario amtes de emviar');
    } else {
    document.getElementById('comentario').value = ''; 

    

    }
    
    
}