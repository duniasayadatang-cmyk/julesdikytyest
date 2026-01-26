document.addEventListener('DOMContentLoaded', () => {
    const areaChips = document.querySelectorAll('.area-chip');

    areaChips.forEach(chip => {
        chip.addEventListener('click', () => {
            // Remove active class from all chips
            areaChips.forEach(c => c.classList.remove('active'));

            // Add active class to clicked chip
            chip.classList.add('active');

            console.log(`Area selected: ${chip.dataset.area}`);
        });
    });

    const searchInput = document.querySelector('.search-input');
    if (searchInput) {
        searchInput.addEventListener('focus', () => {
            console.log('Search focused');
        });
    }

    const notificationBtn = document.querySelector('.notification-btn');
    if (notificationBtn) {
        notificationBtn.addEventListener('click', () => {
            console.log('Notifications clicked');
            // Clear notification dot
            const dot = notificationBtn.querySelector('.notification-dot');
            if (dot) {
                dot.style.display = 'none';
            }
        });
    }
});
