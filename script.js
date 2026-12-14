document.addEventListener('DOMContentLoaded', async () => {
    try {
        const res = await fetch('data.json');
        if (!res.ok) throw new Error(`Failed to load data.json: ${res.status}`);
        const data = await res.json();

        // Brand
        if (data.brand) {
            const brandImg = document.querySelector('.brand img');
            if (brandImg && data.brand.logo) {
                brandImg.src = data.brand.logo;
            }
            const brandName = document.querySelector('.brand span');
            if (brandName && data.brand.name) {
                brandName.innerHTML = data.brand.name.replace(/\n/g, '<br>');
            }
            const emailLink = document.querySelector('.meta a[href^="mailto:"]');
            if (emailLink && data.brand.email) {
                emailLink.href = `mailto:${data.brand.email}`;
                const svg = emailLink.querySelector('svg');
                emailLink.textContent = '';
                if (svg) emailLink.appendChild(svg);
                emailLink.append(data.brand.email);
            }
            const phoneLink = document.querySelector('.meta a[href^="tel:"]');
            if (phoneLink && data.brand.phone) {
                phoneLink.href = `tel:${data.brand.phone.replace(/\s+/g, '')}`;
                const svg = phoneLink.querySelector('svg');
                phoneLink.textContent = '';
                if (svg) phoneLink.appendChild(svg);
                phoneLink.append(data.brand.phone);
            }
            const langSelect = document.querySelector('.meta select');
            if (langSelect && Array.isArray(data.brand.languages)) {
                langSelect.innerHTML = data.brand.languages
                    .map(lang => `<option>${lang}</option>`)
                    .join('');
            }
        }

        // Navigation
        const navList = document.querySelector('nav ul');
        if (navList && Array.isArray(data.nav)) {
            navList.innerHTML = data.nav.map((item, idx) => `
                <li><a href="${item.href}"${idx === 0 ? ' aria-current="page"' : ''}>${item.label}${item.hasDropdown ? `<svg class="c" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>` : ''}</a></li>
            `).join('');
        }

        // Hero
        if (data.hero) {
            const eyebrow = document.querySelector('.hero .eyebrow');
            if (eyebrow && data.hero.eyebrow) eyebrow.textContent = data.hero.eyebrow;

            const heroTitle = document.querySelector('.hero h1');
            if (heroTitle && data.hero.title) {
                heroTitle.innerHTML = data.hero.title.replace(/\n/g, '<br>');
            }

            const heroLead = document.querySelector('.hero .lead');
            if (heroLead && data.hero.lead) heroLead.textContent = data.hero.lead;

            const heroArt = document.querySelector('.hero .art');
            if (heroArt && data.hero.image) {
                heroArt.src = data.hero.image;
                heroArt.alt = data.hero.imageAlt || '';
            }
        }

        // Features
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

        // Solutions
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

        // Banner
        const shipImg = document.querySelector('.banner .ship');
        if (shipImg && data.banner?.image) {
            shipImg.src = data.banner.image;
        }
    } catch (err) {
        console.error('Error initializing page data:', err);
    }
});
