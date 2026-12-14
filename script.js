document.addEventListener('DOMContentLoaded', async () => {
    try {
        const res = await fetch('data.json');
        if (!res.ok) throw new Error(`Failed to load data.json: ${res.status}`);
        const data = await res.json();

        if (data.pageTitle) document.title = data.pageTitle;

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

        const quoteBtn = document.querySelector('nav .quote');
        if (quoteBtn && data.ctaQuote) {
            const svg = quoteBtn.querySelector('svg');
            quoteBtn.textContent = '';
            if (svg) quoteBtn.appendChild(svg);
            quoteBtn.append(data.ctaQuote);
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

            const primaryBtn = document.querySelector('.hero .btn.red');
            if (primaryBtn && data.hero.primaryBtn) {
                const svg = primaryBtn.querySelector('svg');
                primaryBtn.textContent = '';
                primaryBtn.append(`${data.hero.primaryBtn} `);
                if (svg) primaryBtn.appendChild(svg);
            }

            const secondaryBtn = document.querySelector('.hero .btn:not(.red)');
            if (secondaryBtn && data.hero.secondaryBtn) {
                secondaryBtn.textContent = data.hero.secondaryBtn;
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
        const solutionsTitle = document.querySelector('.solutions h2');
        if (solutionsTitle && data.solutionsTitle) {
            solutionsTitle.textContent = data.solutionsTitle;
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

        // Banner
        if (data.banner) {
            const shipImg = document.querySelector('.banner .ship');
            if (shipImg && data.banner.image) {
                shipImg.src = data.banner.image;
                shipImg.alt = data.banner.imageAlt || '';
            }
            const bannerTitle = document.querySelector('.banner .say h2');
            if (bannerTitle && data.banner.title) bannerTitle.textContent = data.banner.title;
            const bannerSub = document.querySelector('.banner .say p');
            if (bannerSub && data.banner.subtitle) bannerSub.textContent = data.banner.subtitle;
        }

        // Footer
        const footerEl = document.querySelector('footer#contact');
        if (footerEl && data.footer) {
            const linksHtml = (data.footer.quickLinks || [])
                .map(l => `<li><a href="${l.href}">${l.label}</a></li>`)
                .join('');
            const email = data.brand?.email || '';
            const phone = data.brand?.phone || '';
            footerEl.innerHTML = `
                <div class="footer-grid">
                    <div class="footer-col">
                        <h3>${data.footer.company || ''}</h3>
                        <p>${data.footer.tagline || ''}</p>
                    </div>
                    <div class="footer-col">
                        <h4>Quick Links</h4>
                        <ul>${linksHtml}</ul>
                    </div>
                    <div class="footer-col">
                        <h4>Contact Us</h4>
                        <ul>
                            ${email ? `<li><a href="mailto:${email}">${email}</a></li>` : ''}
                            ${phone ? `<li><a href="tel:${phone.replace(/\s+/g, '')}">${phone}</a></li>` : ''}
                            ${data.footer.address ? `<li>${data.footer.address}</li>` : ''}
                        </ul>
                    </div>
                </div>
                <div class="footer-bottom">${data.footer.copyright || ''}</div>
            `;
        }
    } catch (err) {
        console.error('Error initializing page data:', err);
    }
});
