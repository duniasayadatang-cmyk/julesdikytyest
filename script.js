document.addEventListener('DOMContentLoaded', () => {
    const feedContainer = document.getElementById('feed');
    const areaSelect = document.getElementById('area-select');

    // Mock Data
    const posts = [
        {
            id: 1,
            user: 'alex_explorer',
            location: 'San Francisco, CA',
            area: 'city',
            content: 'Just discovered this amazing hidden coffee spot in the Mission District! ☕️ #SF #CoffeeLover',
            likes: 42,
            comments: 5
        },
        {
            id: 2,
            user: 'global_nomad',
            location: 'Kyoto, Japan',
            area: 'global',
            content: 'The cherry blossoms are in full bloom. Absolutely magical. 🌸 #Japan #Travel',
            likes: 128,
            comments: 12
        },
        {
            id: 3,
            user: 'tech_insider',
            location: 'Silicon Valley',
            area: 'state',
            content: 'Big announcements coming from the tech world today. Stay tuned! 🚀',
            likes: 89,
            comments: 20
        },
        {
            id: 4,
            user: 'mountain_hiker',
            location: 'Swiss Alps',
            area: 'continent',
            content: 'Fresh air and stunning views. Nothing beats the Alps. 🏔️',
            likes: 256,
            comments: 34
        }
    ];

    // Render Posts
    function renderPosts(filter = 'global') {
        feedContainer.innerHTML = '';

        let displayPosts = posts;

        // Simple filtering simulation
        if (filter !== 'global') {
             displayPosts = posts.filter(post => post.area === filter);
        }

        if (displayPosts.length === 0) {
            feedContainer.innerHTML = '<div style="text-align:center; padding: 40px 20px; color: #6b7280; font-size: 14px;">No posts in this area yet. Try "Global".</div>';
            return;
        }

        displayPosts.forEach(post => {
            const article = document.createElement('article');
            article.className = 'post-card';

            article.innerHTML = `
                <div style="padding: 0 16px;">
                    <div class="post-header">
                        <div class="avatar">
                            <img src="https://ui-avatars.com/api/?name=${post.user}&background=random" alt="${post.user}">
                        </div>
                        <div class="user-info">
                            <span class="username">${post.user}</span>
                            <span class="location-tag">${post.location}</span>
                        </div>
                    </div>
                    <div class="post-content">
                        ${post.content}
                    </div>
                    <div class="post-actions">
                        <div class="action-btn">
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
                            ${post.likes}
                        </div>
                        <div class="action-btn">
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
                            ${post.comments}
                        </div>
                    </div>
                </div>
            `;
            feedContainer.appendChild(article);
        });
    }

    // Initial Render
    renderPosts();

    // Event Listener for Area Selector
    areaSelect.addEventListener('change', (e) => {
        const selectedArea = e.target.value;
        console.log(`Switched to area: ${selectedArea}`);
        renderPosts(selectedArea);
    });
});
