document.addEventListener('DOMContentLoaded', async () => {
    try {
        const res = await fetch('data.json');
        if (!res.ok) throw new Error(`Failed to load data.json: ${res.status}`);
        const data = await res.json();

        const brandImg = document.querySelector('.brand img');
        if (brandImg && data.brand?.logo) {
            brandImg.src = data.brand.logo;
        }

        const heroArt = document.querySelector('.hero .art');
        if (heroArt && data.hero?.image) {
            heroArt.src = data.hero.image;
            heroArt.alt = data.hero.imageAlt || '';
        }

        const featsList = document.querySelector('.feats');
        if (featsList && Array.isArray(data.features)) {
            featsList.innerHTML = data.features.map(feat => `
                <li>
                    ${feat.icon}
                    <div>
                        <strong>${feat.title}</strong>
                        <span>${feat.subtitle}</span>
                    </div>
                </li>
            `).join('');
        }

        const solutionsGrid = document.querySelector('.solutions .grid');
        if (solutionsGrid && Array.isArray(data.solutions)) {
            solutionsGrid.innerHTML = data.solutions.map(item => `
                <li>
                    <a class="card" href="${item.href}">
                        <img src="${item.image}" alt="" width="219" height="133">
                        <span>${item.title}<svg class="i" viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M4 12h16m-6-6 6 6-6 6" />
                        </svg></span>
                    </a>
                </li>
            `).join('');
        }
    } catch (err) {
        console.error('Error initializing page data:', err);
    }
});
