document.addEventListener('DOMContentLoaded', () => {
    // Area Selector Interactivity
    const areaPills = document.querySelectorAll('.area-pill');

    areaPills.forEach(pill => {
        pill.addEventListener('click', () => {
            // Remove active class from all pills
            areaPills.forEach(p => p.classList.remove('active'));

            // Add active class to clicked pill
            pill.classList.add('active');

            // Optional: Log selection
            const scope = pill.getAttribute('data-scope');
            console.log(`Selected scope: ${scope}`);
        });
    });

    // Optional: Log search queries
    const searchInput = document.querySelector('.search-input');
    if (searchInput) {
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                console.log(`Searching for: ${searchInput.value}`);
            }
        });
    }
});
