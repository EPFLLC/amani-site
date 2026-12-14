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
                <li><a href="${item.href}"${idx === 0 ? ' aria-current="page"' : ''}>${item.label}${item.hasDropdown ? `<i data-lucide="chevron-down" class="c" aria-hidden="true"></i>` : ''}</a></li>
            `).join('');
        }

        const quoteBtn = document.querySelector('nav .quote');
        if (quoteBtn) {
            const email = data.brand?.email || '';
            if (email) quoteBtn.href = `mailto:${email}`;
            if (data.ctaQuote) {
                const svg = quoteBtn.querySelector('svg, i');
                quoteBtn.textContent = '';
                if (svg) quoteBtn.appendChild(svg);
                quoteBtn.append(data.ctaQuote);
            }
            if (data.brand?.wechatQr && !quoteBtn.parentElement.classList.contains('quote-wrap')) {
                const wrap = document.createElement('div');
                wrap.className = 'quote-wrap';
                quoteBtn.parentNode.insertBefore(wrap, quoteBtn);
                wrap.appendChild(quoteBtn);

                const tip = document.createElement('div');
                tip.className = 'quote-tooltip';
                tip.innerHTML = `
                    <img src="${data.brand.wechatQr}" alt="WeChat QR Code">
                    <a class="quote-mail" href="mailto:${email}">
                        <i data-lucide="mail" class="i" aria-hidden="true"></i>Email Us
                    </a>
                `;
                wrap.appendChild(tip);

                quoteBtn.addEventListener('click', (e) => {
                    if (window.innerWidth >= 768) {
                        e.preventDefault();
                        wrap.classList.toggle('open');
                    }
                });

                document.addEventListener('click', (e) => {
                    if (!wrap.contains(e.target)) {
                        wrap.classList.remove('open');
                    }
                });

                document.addEventListener('keydown', (e) => {
                    if (e.key === 'Escape') {
                        wrap.classList.remove('open');
                    }
                });
            }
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
                    <i data-lucide="${feat.icon}" class="f" aria-hidden="true"></i>
                    <div>
                        <strong>${feat.title}</strong>
                        <span>${feat.subtitle}</span>
                    </div>
                </li>
            `).join('');
        }

        // About
        if (data.about) {
            const aboutEyebrow = document.querySelector('.about .eyebrow');
            if (aboutEyebrow && data.about.eyebrow) aboutEyebrow.textContent = data.about.eyebrow;
            const aboutTitle = document.querySelector('.about h2');
            if (aboutTitle && data.about.title) aboutTitle.textContent = data.about.title;
            const aboutDesc = document.querySelector('.about .about-desc');
            if (aboutDesc && data.about.description) aboutDesc.textContent = data.about.description;
            const aboutStats = document.querySelector('.about-stats');
            if (aboutStats && Array.isArray(data.about.stats)) {
                aboutStats.innerHTML = data.about.stats.map(s => `
                    <li><strong>${s.value}</strong><span>${s.label}</span></li>
                `).join('');
            }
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
                        <span>${item.title}<i data-lucide="arrow-right" class="i" aria-hidden="true"></i></span>
                    </a>
                </li>
            `).join('');
        }

        // Industries
        if (data.industries) {
            const indTitle = document.querySelector('.industries h2');
            if (indTitle && data.industries.title) indTitle.textContent = data.industries.title;
            const indGrid = document.querySelector('.ind-grid');
            if (indGrid && Array.isArray(data.industries.items)) {
                indGrid.innerHTML = data.industries.items.map(item => `
                    <li>
                        <i data-lucide="${item.icon}" class="f" aria-hidden="true"></i>
                        <h3>${item.title}</h3>
                        <p>${item.description}</p>
                    </li>
                `).join('');
            }
        }

        if (window.lucide) {
            lucide.createIcons();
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
            const mobile = data.brand?.mobile || '';
            const vertLogo = data.brand?.vertLogo || '';
            footerEl.innerHTML = `
                <div class="footer-grid">
                    <div class="footer-col">
                        ${vertLogo ? `<img class="footer-logo" src="${vertLogo}" alt="${data.footer.company || 'Amani'}">` : ''}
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
                            ${mobile ? `<li><a href="tel:${mobile.replace(/\s+/g, '')}">${mobile}</a></li>` : ''}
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
