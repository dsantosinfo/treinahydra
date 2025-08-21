document.addEventListener('DOMContentLoaded', () => {
    const mainVideo = document.getElementById('main-video');
    const videoSource = mainVideo.querySelector('source');
    const videoTitle = document.getElementById('video-title');
    const videoDescription = document.getElementById('video-description');
    const playlistContainer = document.getElementById('playlist-container');
    const cadastrosContainer = document.getElementById('cadastros-tags');

    const urlParams = new URLSearchParams(window.location.search);
    let currentVideoId = urlParams.get('video');

    function findVideoAndCategory(videoId) {
        for (const categoryName in videoDatabase) {
            const categoryVideos = videoDatabase[categoryName];
            const video = categoryVideos.find(v => v.id === videoId);
            if (video) {
                return { video, categoryName, categoryVideos };
            }
        }
        return null;
    }

    function loadVideo(videoId) {
        const context = findVideoAndCategory(videoId);
        if (!context) {
            console.error('Vídeo não encontrado!');
            const firstCategory = Object.keys(videoDatabase)[0];
            const firstVideo = videoDatabase[firstCategory][0];
            loadVideo(firstVideo.id);
            return;
        }

        const { video, categoryVideos } = context;
        videoSource.src = video.video;
        videoTitle.textContent = video.title;
        videoDescription.textContent = video.desc;
        
        mainVideo.load();
        mainVideo.play();
        
        currentVideoId = videoId;
        window.history.pushState({}, '', `player.html?video=${videoId}`);
        
        populatePlaylist(categoryVideos);
        populateCadastros(video.cadastros); // Chama a nova função
        updatePlaylistActiveState();
    }

    // NOVA FUNÇÃO: Popula as tags de cadastros relacionados
    function populateCadastros(cadastrosArray) {
        if (!cadastrosContainer || !cadastrosArray || cadastrosArray.length === 0) {
            cadastrosContainer.parentElement.style.display = 'none';
            return;
        }
        cadastrosContainer.parentElement.style.display = 'block';
        cadastrosContainer.innerHTML = cadastrosArray.map(tag => `<span class="tag">${tag}</span>`).join('');
    }

    function populatePlaylist(videos) {
        const fallbackThumb = 'https://hydra.asafsolucoes.com.br/Assets/images/Regular_horizontal.png';
        playlistContainer.innerHTML = videos.map(video => `
            <a href="player.html?video=${video.id}" class="playlist-item" data-id="${video.id}">
                <img src="${video.thumbnail}" 
                     alt="${video.title}" 
                     class="playlist-thumb"
                     onerror="this.onerror=null; this.src='${fallbackThumb}'; this.classList.add('thumbnail-fallback');">
                <div class="playlist-info">
                    <span class="playlist-title">${video.title}</span>
                    <span class="playlist-channel">${video.channel}</span>
                </div>
            </a>
        `).join('');

        document.querySelectorAll('.playlist-item').forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const videoId = item.getAttribute('data-id');
                loadVideo(videoId);
            });
        });
    }
    
    function updatePlaylistActiveState() {
         document.querySelectorAll('.playlist-item').forEach(item => {
            const videoId = item.getAttribute('data-id');
            if (videoId === currentVideoId) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });
    }

    function playNextVideo() {
        const context = findVideoAndCategory(currentVideoId);
        if (!context) return;
        const { categoryVideos } = context;
        const currentVideoIndex = categoryVideos.findIndex(v => v.id === currentVideoId);
        const nextVideoIndex = currentVideoIndex + 1;
        if (nextVideoIndex < categoryVideos.length) {
            const nextVideo = categoryVideos[nextVideoIndex];
            loadVideo(nextVideo.id);
        }
    }

    mainVideo.addEventListener('ended', playNextVideo);

    loadVideo(currentVideoId);
});