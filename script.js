document.addEventListener('DOMContentLoaded', () => {
    const pills = document.querySelectorAll('.pill');

    pills.forEach(pill => {
        pill.addEventListener('click', (e) => {
            // Remove active class from all pills
            pills.forEach(p => p.classList.remove('active'));

            // Add active class to clicked pill
            e.target.classList.add('active');

            // Center the clicked pill
            e.target.scrollIntoView({
                behavior: 'smooth',
                block: 'nearest',
                inline: 'center'
            });

            console.log(`Switched to area: ${e.target.dataset.target}`);
        });
    });
});
