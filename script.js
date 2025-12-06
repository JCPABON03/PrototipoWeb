// Perfiles de ejemplo
const profiles = [
    {
        name: "Mariana, 20",
        career: "📚 Ingeniería de Sistemas",
        interests: "💫 Intereses: Música, Deporte, Anime"
    },
    {
        name: "Andrea, 21",
        career: "📚 Administración de Empresas",
        interests: "💫 Intereses: Fotografía, Viajes, Café"
    },
    {
        name: "Sofia, 19",
        career: "📚 Diseño Gráfico",
        interests: "💫 Intereses: Arte, Cine, Naturaleza"
    },
    {
        name: "Carolina, 22",
        career: "📚 Medicina",
        interests: "💫 Intereses: Lectura, Yoga, Voluntariado"
    }
];

let currentProfileIndex = 0;

// Función para cambiar al siguiente perfil
function nextProfile() {
    const card = document.querySelector('.profile-card');
    
    // Animación de salida
    card.style.animation = 'none';
    card.offsetHeight; // Trigger reflow
    card.style.animation = 'scaleOut 0.3s ease';
    
    setTimeout(() => {
        currentProfileIndex = (currentProfileIndex + 1) % profiles.length;
        const profile = profiles[currentProfileIndex];
        
        document.getElementById('name').textContent = profile.name;
        document.querySelectorAll('.profile-card p')[0].textContent = profile.career;
        document.querySelectorAll('.profile-card p')[1].textContent = profile.interests;
        
        // Animación de entrada
        card.style.animation = 'scaleIn 0.5s ease';
    }, 300);
}

// Función para hacer match
function match() {
    location.href = 'match.html';
}

// Agregar animación de salida al CSS si no existe
const style = document.createElement('style');
style.textContent = `
    @keyframes scaleOut {
        from {
            opacity: 1;
            transform: scale(1);
        }
        to {
            opacity: 0;
            transform: scale(0.8);
        }
    }
`;
document.head.appendChild(style);