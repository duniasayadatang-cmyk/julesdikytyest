document.addEventListener('DOMContentLoaded', () => {
    const areaPills = document.querySelectorAll('.area-pill');

    areaPills.forEach(pill => {
        pill.addEventListener('click', () => {
            // Remove active class from all pills
            areaPills.forEach(p => p.classList.remove('active'));

            // Add active class to clicked pill
            pill.classList.add('active');

            // Scroll the clicked pill into view (center it)
            pill.scrollIntoView({
                behavior: 'smooth',
                block: 'nearest',
                inline: 'center'
            });

            // Placeholder logic: filter content based on selection would go here
            console.log(`Switched to area: ${pill.dataset.target}`);
        });
    });
});
