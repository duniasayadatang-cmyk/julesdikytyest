document.addEventListener('DOMContentLoaded', () => {
    // Area Selector Logic
    const areaItems = document.querySelectorAll('.area-item');

    areaItems.forEach(item => {
        item.addEventListener('click', () => {
            // Remove active class from all items
            areaItems.forEach(i => i.classList.remove('active'));

            // Add active class to clicked item
            item.classList.add('active');

            // In a real app, this would filter the feed based on the area
            const area = item.getAttribute('data-area');
            console.log(`Switched to area: ${area}`);
        });
    });

    // Search Bar Logic
    const searchInput = document.querySelector('.search-container input');

    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            const query = searchInput.value;
            if (query.trim()) {
                console.log(`Searching for: ${query}`);
                // In a real app, this would perform a search
                alert(`Searching for: ${query}`);
                searchInput.blur(); // Dismiss keyboard
            }
        }
    });

    // Notification Button Logic
    const notificationBtn = document.querySelector('.notification-btn');
    notificationBtn.addEventListener('click', () => {
        console.log('Notifications clicked');
        // Clear notification dot for demo
        const dot = notificationBtn.querySelector('.notification-dot');
        if (dot) {
            dot.style.display = 'none';
        }
    });
});
