document.addEventListener('DOMContentLoaded', () => {
    
    // =======================================================
    // PARTE 1: LÓGICA PARA POPULAR CONTEÚDO E SIDEBAR
    // =======================================================
    const videoListContainer = document.getElementById('video-list-container');
    const sidebarCategoriesContainer = document.getElementById('sidebar-categories-container');

    // Função para criar um ID seguro para URLs a partir do nome da categoria
    function createCategoryId(name) {
        return 'cat-' + name.toLowerCase()
                             .replace(/[^\w\s]/gi, '') // Remove caracteres especiais
                             .replace(/\s+/g, '-'); // Substitui espaços por hífens
    }

    // Popula a grade de vídeos principal
    function populateVideoGrid() {
        if (!videoListContainer) return;

        let htmlContent = '';
        const fallbackThumb = 'https://hydra.asafsolucoes.com.br/Assets/images/Regular_horizontal.png';

        for (const category in videoDatabase) {
            const categoryId = createCategoryId(category);
            // Adiciona o ID de âncora ao H2 da categoria
            htmlContent += `<h2 class="category-title" id="${categoryId}">${category}</h2>`;
            
            const videosInCategory = videoDatabase[category].map(video => `
                <a href="player.html?video=${video.id}" class="video-card">
                  <div class="thumbnail-container">
                    <img src="${video.thumbnail}" 
                         alt="Thumbnail para ${video.title}" 
                         class="thumbnail" 
                         onerror="this.onerror=null; this.src='${fallbackThumb}'; this.classList.add('thumbnail-fallback');" />
                    <p class="duration">${video.duration}</p>
                  </div>
                  <div class="video-info">
                    <div class="video-details">
                      <h2 class="title">${video.title}</h2>
                      <p class="channel-name">${video.channel}</p>
                    </div>
                  </div>
                </a>
            `).join('');

            htmlContent += `<div class="video-list">${videosInCategory}</div>`;
        }
        videoListContainer.innerHTML = htmlContent;
    }

    // NOVA FUNÇÃO: Popula a sidebar com as categorias
    function populateSidebarCategories() {
        if (!sidebarCategoriesContainer) return;

        let categoryLinksHtml = '';
        for (const category in videoDatabase) {
            const categoryId = createCategoryId(category);
            categoryLinksHtml += `<a href="#${categoryId}" class="link-item sidebar-category-link">${category}</a>`;
        }
        sidebarCategoriesContainer.innerHTML = categoryLinksHtml;
    }

    populateVideoGrid();
    populateSidebarCategories();
    
    // =======================================================
    // PARTE 2: LÓGICA DA INTERFACE (SIDEBAR, MODO ESCURO, ETC)
    // =======================================================
    const menuButtons = document.querySelectorAll(".menu-button");
    const screenOverlay = document.querySelector(".main-layout .screen-overlay");
    const themeButton = document.querySelector(".navbar .theme-button i");
    const searchButton = document.querySelector("#search-button");
    const searchBackButton = document.querySelector("#search-back-button");

    menuButtons.forEach((button) => {
        button.addEventListener("click", () => {
            document.body.classList.toggle("sidebar-hidden");
        });
    });

    if (screenOverlay) {
        screenOverlay.addEventListener("click", () => {
            document.body.classList.toggle("sidebar-hidden");
        });
    }

    if (themeButton) {
        if (localStorage.getItem("darkMode") === "enabled") {
            document.body.classList.add("dark-mode");
            themeButton.classList.replace("uil-moon", "uil-sun");
        } else {
            themeButton.classList.replace("uil-sun", "uil-moon");
        }

        themeButton.addEventListener("click", () => {
            const isDarkMode = document.body.classList.toggle("dark-mode");
            localStorage.setItem("darkMode", isDarkMode ? "enabled" : "disabled");
            themeButton.classList.toggle("uil-sun", isDarkMode);
            themeButton.classList.toggle("uil-moon", !isDarkMode);
        });
    }

    if (window.innerWidth >= 768) {
        document.body.classList.remove("sidebar-hidden");
    }

    const toggleSearchBar = () => {
        document.body.classList.toggle("show-mobile-search");
    };

    if (searchButton) {
        searchButton.addEventListener("click", toggleSearchBar);
    }
    if (searchBackButton) {
        searchBackButton.addEventListener("click", toggleSearchBar);
    }
});