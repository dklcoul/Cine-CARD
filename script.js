const state= {
    currentFilter: 'popular',
    currentPage: 1,
    totalPages: 1,
    selectedGenre: null,
    searchQuery: '',
    viewMode: 'grid',
    favorites: JSON.parse(localStorage.getItem('favorites')) || [],
    cache: new Map()
};

const elements= {
    moviesGrid: document.getElementById('moviesGrid'),
    searchInput: document.getElementById('searchInput'),
    searchBtn: document.getElementById('searchBtn'),
    filterTabs: document.querySelectorAll('.filter-tab'),
    genreButtons: document.getElementById('genreButtons'),
    loadingSpinner: document.getElementById('loadingSpinner'),
    loadMore: document.getElementById('loadMore'),
    modal: document.getElementById('movieModal'),
    modalBody: document.getElementById('modalBody'),
    sectionTitle: document.getElementById('sectionTitle'),
    viewBtns: document.querySelectorAll('.view-btn'),
    menuToggle: document.getElementById('menuToggle'),
    navLinks: document.querySelector('.nav-links'),
    footerGenres: document.getElementById('footerGenres')
};
document.addEventListener('DOMContentLoaded', async () => {
    await loadGenres();
    await loadMovies(state.currentFilter);
    setupEventListeners();
    updateHeroStats();
});

function setupEventListeners() {
    elements.filterTabs.forEach(tab => {
        tab.addEventListener('click', async (e) => {
            elements.filterTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            state.currentFilter = tab.dataset.filter;
            state.currentPage = 1;
            state.selectedGenre = null;
            elements.sectionTitle.textContent = tab.textContent.trim();
            await loadMovies(state.currentFilter);
        });
    });
};
elements.searchBtn.addEventListener('click', handleSearch);
    elements.searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleSearch();
    });
elements.loadMore.querySelector('button').addEventListener('click', loadMoreMovies);

    // Modal
    document.querySelector('.close-modal').addEventListener('click', closeModal);
    elements.modal.addEventListener('click', (e) => {
        if (e.target === elements.modal) closeModal();
    });
    elements.viewBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            elements.viewBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            state.viewMode = btn.dataset.view;
            elements.moviesGrid.className = `movies-grid ${state.viewMode}-view`;
        });
    });
    elements.menuToggle.addEventListener('click', () => {
        elements.navLinks.classList.toggle('active');
    });

    // Scroll infini
    window.addEventListener('scroll', handleInfiniteScroll);
    {
}
async function loadGenres() {
    try {
        const response = await fetch(
            `${CONFIG.BASE_URL}/genre/movie/list?api_key=${CONFIG.API_KEY}&language=${CONFIG.LANGUAGE}`
        );
        const data = await response.json();
        displayGenres(data.genres);
    } catch (error) {
        console.error('Erreur lors du chargement des genres:', error);
    }
}

        if (page === 1) {
            displayMovies(data.results);
        } else {
            appendMovies(data.results);
        }

       async function loadMoviesByGenre(genreId) {
    showLoading();

    try {
        const response = await fetch(
            `${CONFIG.BASE_URL}/discover/movie?api_key=${CONFIG.API_KEY}&language=${CONFIG.LANGUAGE}&sort_by=popularity.desc&include_adult=false&include_video=false&page=1&with_genres=${genreId}`
        );

        if (!response.ok) {
            throw new Error("Erreur lors du chargement");
        }

        const data = await response.json();

        state.totalPages = data.total_pages;
        state.currentPage = 1;

        displayMovies(data.results);

        elements.loadMore.classList.toggle(
            'show',
            state.currentPage < state.totalPages
        );

    } catch (error) {
        console.error('Erreur:', error);
        showError('Impossible de charger les films. Veuillez réessayer plus tard.');
    } finally {
        hideLoading();
    }
}

  
