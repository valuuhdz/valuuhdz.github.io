document.addEventListener('DOMContentLoaded', () => {
    const navLinks = document.querySelectorAll('.browser-nav a');
    const sections = document.querySelectorAll('.app-section');
    const spidermanCard = document.getElementById('spiderman');
    const batmanCard = document.getElementById('batman');
    const backButtons = document.querySelectorAll('.back-button');
    const charactersContainer = document.querySelector('.characters-container');
    let lastChoice = '';

    // Función para mostrar una sección específica
    function setActiveSection(targetId) {
        sections.forEach(section => {
            section.classList.remove('active');
        });
        document.getElementById(targetId).classList.add('active');
    }

    // Navegación principal
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            navLinks.forEach(nav => nav.classList.remove('active'));
            link.classList.add('active');
            const targetSection = link.getAttribute('data-section');
            setActiveSection(targetSection);
        });
    });

    // Lógica para elegir personaje
    spidermanCard.addEventListener('click', () => {
        lastChoice = 'spiderman';
        charactersContainer.classList.add('hide-batman');
        
        setTimeout(() => {
            setActiveSection('spiderman-info');
            charactersContainer.classList.remove('hide-batman');
        }, 1000);
    });

    batmanCard.addEventListener('click', () => {
        lastChoice = 'batman';
        charactersContainer.classList.add('hide-spiderman');

        setTimeout(() => {
            setActiveSection('batman-info');
            charactersContainer.classList.remove('hide-spiderman');
        }, 1000);
    });

    // Lógica del botón de "Regresar"
    backButtons.forEach(button => {
        button.addEventListener('click', () => {
            const activeInfoSection = document.querySelector('.app-section.active');
            
            activeInfoSection.style.opacity = '0';
            
            setTimeout(() => {
                activeInfoSection.classList.remove('active');
                setActiveSection('inicio');
                
                if (lastChoice === 'spiderman') {
                    charactersContainer.classList.add('return-from-right');
                } else if (lastChoice === 'batman') {
                    charactersContainer.classList.add('return-from-left');
                }
                
                setTimeout(() => {
                    charactersContainer.classList.remove('return-from-right', 'return-from-left');
                }, 1000);

                navLinks.forEach(link => link.classList.remove('active'));
                document.querySelector('a[data-section="inicio"]').classList.add('active');
                
            }, 800);
        });
    });
});
