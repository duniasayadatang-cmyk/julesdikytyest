document.addEventListener('DOMContentLoaded', () => {
    console.log("Aura initialized.");

    const searchInput = document.querySelector('.search-input');
    const areaSelector = document.querySelector('.area-selector');
    const notifBtn = document.querySelector('.notification-btn');

    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            console.log(`Searching for: ${e.target.value}`);
        });
    }

    if (areaSelector) {
        areaSelector.addEventListener('change', (e) => {
            console.log(`Area changed to: ${e.target.value}`);
            // Simulation of filtering content
            const posts = document.querySelectorAll('.post');
            posts.forEach(post => {
                // simple visual feedback
                post.style.opacity = '0.5';
                setTimeout(() => {
                    post.style.opacity = '1';
                }, 300);
            });
        });
    }

    if (notifBtn) {
        notifBtn.addEventListener('click', () => {
            console.log("Notifications clicked");
            alert("You have 3 new notifications!");
        });
    }
});
