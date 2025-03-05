// Project data
const projects = [
    {
        id: 'minigame',
        title: 'This Minigame Idea Does Not Exist',
        url: 'https://websim.ai/@api/this-minigame-idea-does-not-exist',
        thumbnailColor: '#E91E63',
        icon: '🎮'
    },
    {
        id: 'programming-language',
        title: 'This Programming Language Does Not Exist',
        url: 'https://websim.ai/@api/this-programming-language-does-not-exist',
        thumbnailColor: '#2196F3',
        icon: '💻'
    },
    {
        id: 'date',
        title: 'This Date Does Not Exist',
        url: 'https://websim.ai/@api/this-date-does-not-exist',
        thumbnailColor: '#FF9800',
        icon: '📅'
    },
    {
        id: 'soda',
        title: 'This Soda Does Not Exist',
        url: 'https://websim.ai/@api/this-soda-does-not-exist',
        thumbnailColor: '#4CAF50',
        icon: '🥤'
    },
    {
        id: 'cat',
        title: 'This Cat Does Not Exist',
        url: 'https://websim.ai/@api/this-cat-does-not-exist',
        thumbnailColor: '#9C27B0',
        icon: '🐱'
    },
    {
        id: 'wireframe',
        title: 'This Wireframe Does Not Exist',
        url: 'https://websim.ai/@api/this-wireframe-does-not-exist/1',
        thumbnailColor: '#607D8B',
        icon: '📐'
    },
    {
        id: 'arcade-game',
        title: 'This Classic Arcade Game Does Not Exist',
        url: 'https://websim.ai/@api/this-classic-arcade-game-does-not-exist/',
        thumbnailColor: '#F44336',
        icon: '🕹️'
    },
    {
        id: 'slideshow',
        title: 'This Slideshow Cartoon Does Not Exist',
        url: 'https://websim.ai/@api/this-slideshow-cartoon-does-not-exist',
        thumbnailColor: '#FFEB3B',
        icon: '📽️'
    },
    {
        id: 'fridge',
        title: 'This Fridge Does Not Exist',
        url: 'https://websim.ai/@api/this-fridge-does-not-exist/',
        thumbnailColor: '#00BCD4',
        icon: '❄️'
    },
    {
        id: 'planet',
        title: 'This Planet Does Not Exist',
        url: 'https://websim.ai/@api/this-planet-does-not-exist',
        thumbnailColor: '#3F51B5',
        icon: '🪐'
    },
    {
        id: 'tetris',
        title: 'This Tetris Game Does Not Exist',
        url: 'https://websim.ai/@api/this-tetris-game-does-not-exist',
        thumbnailColor: '#673AB7',
        icon: '🧩'
    }
];

document.addEventListener('DOMContentLoaded', () => {
    const projectsGrid = document.getElementById('projects-grid');
    const fullscreenView = document.getElementById('fullscreen-view');
    const projectIframe = document.getElementById('project-iframe');
    const closeFullscreenBtn = document.getElementById('close-fullscreen');
    
    // Render project cards
    function renderProjects() {
        projects.forEach(project => {
            const card = document.createElement('div');
            card.classList.add('project-card');
            card.setAttribute('data-url', project.url);
            
            card.innerHTML = `
                <div class="card-content">
                    <div class="project-thumbnail" style="background-color: ${project.thumbnailColor}">
                        <span style="font-size: 3rem;">${project.icon}</span>
                    </div>
                    <div class="project-info">
                        <h3 class="project-title">${project.title}</h3>
                    </div>
                    <div class="one-prompt-badge">
                        <svg class="badge-icon" viewBox="0 0 24 24">
                            <circle cx="12" cy="12" r="10" fill="#f44336"/>
                            <text x="12" y="17" font-size="14" text-anchor="middle" fill="white" font-weight="bold">1</text>
                        </svg>
                        <span class="badge-text">prompt</span>
                    </div>
                </div>
            `;
            
            card.addEventListener('click', () => {
                openFullscreen(project.url);
            });
            
            projectsGrid.appendChild(card);
        });
    }
    
    // Open fullscreen view
    function openFullscreen(url) {
        projectIframe.src = url;
        fullscreenView.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
    
    // Close fullscreen view
    function closeFullscreen() {
        fullscreenView.style.display = 'none';
        document.body.style.overflow = 'auto';
        setTimeout(() => {
            projectIframe.src = '';
        }, 300);
    }
    
    // Event listeners
    closeFullscreenBtn.addEventListener('click', closeFullscreen);
    
    // Escape key to close fullscreen
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && fullscreenView.style.display === 'block') {
            closeFullscreen();
        }
    });
    
    // Initialize app
    renderProjects();
});

