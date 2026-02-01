document.addEventListener('DOMContentLoaded', () => {
    const pills = document.querySelectorAll('.pill');

    pills.forEach(pill => {
        pill.addEventListener('click', () => {
            // Remove active class from all pills
            pills.forEach(p => p.classList.remove('active'));
            // Add active class to clicked pill
            pill.classList.add('active');

            // Scroll to ensure the active pill is visible/centered
            pill.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
        });
    });

    console.log("Aura app initialized");
});
