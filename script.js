document.addEventListener('DOMContentLoaded', () => {
    const pills = document.querySelectorAll('.area-pill');

    pills.forEach(pill => {
        pill.addEventListener('click', () => {
            // Remove active class from all pills
            pills.forEach(p => p.classList.remove('active'));

            // Add active class to clicked pill
            pill.classList.add('active');

            // Center the selected pill
            pill.scrollIntoView({
                behavior: 'smooth',
                block: 'nearest',
                inline: 'center'
            });

            // Update feed content placeholder (optional, but good for feedback)
            const target = pill.getAttribute('data-target');
            console.log(`Switched to ${target} view`);
        });
    });
});
