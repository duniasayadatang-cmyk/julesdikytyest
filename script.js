document.addEventListener('DOMContentLoaded', () => {
    const areaPills = document.querySelectorAll('.area-pill');

    areaPills.forEach(pill => {
        pill.addEventListener('click', () => {
            // Remove active class from all pills
            areaPills.forEach(p => p.classList.remove('active'));

            // Add active class to clicked pill
            pill.classList.add('active');

            // Smooth scroll to center the selected pill
            pill.scrollIntoView({
                behavior: 'smooth',
                block: 'nearest',
                inline: 'center'
            });

            console.log(`Area selected: ${pill.dataset.area}`);
        });
    });

    console.log("Aura app initialized.");
});
