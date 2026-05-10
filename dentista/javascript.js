document.addEventListener('DOMContentLoaded', () => {
    
    // 1. LÓGICA DEL MODAL
    const modal = document.getElementById("modalCita");
    const btnAbrir = document.getElementById("btnAbrirCita");
    const btnCerrar = document.querySelector(".close-btn");
    const formulario = document.getElementById("formCita");

    // Abrir Modal
    btnAbrir.onclick = () => {
        modal.style.display = "block";
        document.body.style.overflow = "hidden"; // Bloquea el scroll de atrás
    }

    // Cerrar Modal
    const cerrarModal = () => {
        modal.style.display = "none";
        document.body.style.overflow = "auto";
    }

    btnCerrar.onclick = cerrarModal;

    window.onclick = (event) => {
        if (event.target == modal) cerrarModal();
    }

    // Enviar Formulario (Simulación)
    formulario.onsubmit = (e) => {
        e.preventDefault();
        const nombre = document.getElementById('nombre').value;
        const servicio = document.getElementById('servicio').value;
        
        alert(`✅ ¡Solicitud Exitosa!\n\nHola ${nombre}, hemos agendado tu cita para ${servicio}. Nos pondremos en contacto contigo pronto.`);
        
        cerrarModal();
        formulario.reset();
    }

    // 2. EFECTO RIPPLE (Ondas en botones)
    const botones = document.querySelectorAll('.btn-main, .btn-cita, .btn-secondary');
    
    botones.forEach(boton => {
        boton.addEventListener('click', function(e) {
            let x = e.clientX - e.target.getBoundingClientRect().left;
            let y = e.clientY - e.target.getBoundingClientRect().top;
            
            let ripple = document.createElement('span');
            ripple.classList.add('ripple');
            ripple.style.left = `${x}px`;
            ripple.style.top = `${y}px`;
            
            this.appendChild(ripple);
            
            setTimeout(() => { ripple.remove(); }, 600);
        });
    });

    // 3. ANIMACIÓN SIMPLE AL HACER SCROLL
    const observarSecciones = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.card, .team-card').forEach(el => {
        el.style.opacity = "0";
        el.style.transform = "translateY(30px)";
        el.style.transition = "all 0.6s ease-out";
        observarSecciones.observe(el);
    });

    // Hacer que los botones de los paquetes también abran el modal
const botonesPaquetes = document.querySelectorAll('.price-card button');

botonesPaquetes.forEach(btn => {
    btn.addEventListener('click', () => {
        // Obtenemos el nombre del paquete para pre-seleccionarlo si quisiéramos
        const nombrePaquete = btn.parentElement.querySelector('h3').innerText;
        console.log("Usuario interesado en: " + nombrePaquete);
        
        // Reutilizamos la función de abrir modal
        modal.style.display = "block";
        document.body.style.overflow = "hidden";
    });
});
});