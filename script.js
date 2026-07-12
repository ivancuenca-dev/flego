// ============================================================ //
// MODO OSCURO
// Sirve para guardar la preferencia del usuario y cambiar entre
// modo claro y oscuro en toda la web
// ============================================================ //
const toggle = document.getElementById('themeToggle');
const saved = localStorage.getItem('theme');

if (saved === 'dark') {
    document.body.classList.add('dark');
    if (toggle) toggle.innerHTML = '<i class="fas fa-sun"></i>';
}

if (toggle) {
    toggle.addEventListener('click', () => {
        document.body.classList.toggle('dark');
        const dark = document.body.classList.contains('dark');
        localStorage.setItem('theme', dark ? 'dark' : 'light');
        toggle.innerHTML = dark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
    });
}

// ============================================================ //
// ANIMACIONES AL SCROLL
// Sirve para que los elementos aparezcan con una animación suave
// cuando el usuario hace scroll hacia ellos
// ============================================================ //
const animatedElements = document.querySelectorAll(
    '.hero-content, .card, .page-header, .info-box, form, .contacto-inner, ' +
    '.sobre-nosotros-inner, .lead-magnet-inner, .testimonios-inner'
);

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.classList.add('visible');
            }, index * 80);
        }
    });
}, { 
    threshold: 0.15,
    rootMargin: '0px 0px -60px 0px'
});

animatedElements.forEach(el => observer.observe(el));

// ============================================================ //
// HEADER SCROLL
// Sirve para cambiar el estilo del header cuando el usuario
// hace scroll hacia abajo (más compacto)
// ============================================================ //
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (window.scrollY > 30) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// ============================================================ //
// FORMULARIOS
// Sirve para mostrar un mensaje de agradecimiento cuando se
// envía un formulario, sin recargar la página
// ============================================================ //
document.querySelectorAll('form:not(.lead-form)').forEach(form => {
    form.addEventListener('submit', (e) => {
        // Solo prevenimos si NO tiene action (para no bloquear Formspree)
        if (!form.hasAttribute('action')) {
            e.preventDefault();
            const nombre = form.querySelector('input[placeholder*="Nombre"]')?.value || '';
            
            const toast = document.createElement('div');
            toast.className = 'toast';
            toast.innerHTML = `
                <div class="toast-icon">✦</div>
                <div>
                    <strong>¡Gracias ${nombre || '!'}!</strong>
                    <span>Santiago Ledezma te contactará pronto.</span>
                </div>
            `;
            document.body.appendChild(toast);
            
            setTimeout(() => {
                toast.classList.add('hide');
                setTimeout(() => toast.remove(), 400);
            }, 4500);
            
            form.reset();
        }
    });
});

// ============================================================ //
// LEAD MAGNET (Formulario de descarga)
// Sirve para captar emails y mostrar un mensaje personalizado
// ============================================================ //
const leadForm = document.getElementById('leadForm');
if (leadForm) {
    leadForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const nombre = leadForm.querySelector('input[placeholder*="nombre"]')?.value || '';
        const email = leadForm.querySelector('input[type="email"]')?.value || '';
        
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.innerHTML = `
            <div class="toast-icon">📚</div>
            <div>
                <strong>¡Gracias ${nombre}!</strong>
                <span>Te enviamos la guía a ${email}. Revisa tu correo.</span>
            </div>
        `;
        document.body.appendChild(toast);
        
        setTimeout(() => {
            toast.classList.add('hide');
            setTimeout(() => toast.remove(), 400);
        }, 5000);
        
        leadForm.reset();
    });
}

// ============================================================ //
// FAQ - ACORDEÓN
// Sirve para que las preguntas frecuentes se desplieguen al hacer clic
// ============================================================ //
document.querySelectorAll('.faq-question').forEach(question => {
    question.addEventListener('click', () => {
        const item = question.parentElement;
        const isActive = item.classList.contains('active');
        
        // Cerrar todos los demás
        document.querySelectorAll('.faq-item').forEach(other => {
            if (other !== item) {
                other.classList.remove('active');
            }
        });
        
        // Alternar el actual
        if (isActive) {
            item.classList.remove('active');
        } else {
            item.classList.add('active');
        }
    });
});

// ============================================================ //
// TOAST DE BIENVENIDA
// Sirve para dar una bienvenida cálida al usuario cuando entra
// ============================================================ //
setTimeout(() => {
    const toast = document.createElement('div');
    toast.className = 'toast welcome';
    toast.innerHTML = `
        <div class="toast-icon">✦</div>
        <div>
            <strong>Bienvenido a FLEGO</strong>
            <span>Consultas: flego.arg@gmail.com</span>
        </div>
    `;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.classList.add('hide');
        setTimeout(() => toast.remove(), 400);
    }, 5000);
}, 1200);

// ============================================================ //
// LOADER (opcional)
// Sirve para mostrar un loader mientras la página carga
// ============================================================ //
window.addEventListener('load', () => {
    const loader = document.querySelector('.loader');
    if (loader) {
        loader.classList.add('hidden');
        setTimeout(() => loader.remove(), 500);
    }
});