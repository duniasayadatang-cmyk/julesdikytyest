document.addEventListener('DOMContentLoaded', () => {
    const pills = document.querySelectorAll('.pill');

    pills.forEach(pill => {
        pill.addEventListener('click', () => {
            // Remove active class from all
            pills.forEach(p => p.classList.remove('active'));
            // Add active class to clicked
            pill.classList.add('active');
        });
    });
});
