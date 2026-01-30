document.addEventListener('DOMContentLoaded', () => {
    // Area Selector Logic
    const pills = document.querySelectorAll('.pill');

    pills.forEach(pill => {
        pill.addEventListener('click', () => {
            // Remove active class from all pills
            pills.forEach(p => p.classList.remove('active'));
            // Add active class to clicked pill
            pill.classList.add('active');

            console.log(`Area selected: ${pill.textContent}`);
        });
    });

    // Search Bar Interaction
    const searchInput = document.querySelector('.search-input');
    if (searchInput) {
        searchInput.addEventListener('focus', () => {
            console.log('Search bar focused');
        });

        searchInput.addEventListener('input', (e) => {
            console.log(`Searching for: ${e.target.value}`);
        });
    }

    // Notification Interaction
    const notificationBtn = document.querySelector('.notification-btn');
    if (notificationBtn) {
        notificationBtn.addEventListener('click', () => {
            console.log('Notifications clicked');
        });
    }
});
