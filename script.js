document.addEventListener('DOMContentLoaded', () => {
    document.documentElement.classList.add('js');

    // Mobile menu toggle & move .top-actions into nav on mobile
    const menuBtn = document.querySelector('.menu');
    const nav = document.querySelector('nav');
    const topEl = document.querySelector('.top');
    const topActions = document.querySelector('.top-actions');
    if (menuBtn && nav) {
        menuBtn.addEventListener('click', () => nav.classList.toggle('open'));
    }
    if (topEl && topActions && nav) {
        const mq = window.matchMedia('(max-width: 650px)');
        const syncActionsPosition = (e) => {
            if (e.matches) {
                nav.appendChild(topActions);
            } else {
                topEl.insertBefore(topActions, menuBtn || null);
            }
        };
        syncActionsPosition(mq);
        mq.addEventListener('change', syncActionsPosition);
    }

    const langSwitch = document.getElementById('lang-switch');
    const quoteBtn = document.querySelector('.quote');

    function setupQuoteTooltip(data) {
        if (!quoteBtn) return;
        const email = data.brand?.email || 'sales@beijingamani.com';
        quoteBtn.href = `mailto:${email}`;
        if (data.ctaQuote) quoteBtn.textContent = data.ctaQuote;

        let wrap = quoteBtn.parentElement;
        if (data.brand?.wechatQr) {
            if (!wrap.classList.contains('quote-wrap')) {
                wrap = document.createElement('div');
                wrap.className = 'quote-wrap';
                quoteBtn.parentNode.insertBefore(wrap, quoteBtn);
                wrap.appendChild(quoteBtn);

                const tip = document.createElement('div');
                tip.className = 'quote-tooltip';
                wrap.appendChild(tip);

                quoteBtn.addEventListener('click', (e) => {
                    if (window.innerWidth >= 768) {
                        e.preventDefault();
                        wrap.classList.toggle('open');
                    }
                });

                document.addEventListener('click', (e) => {
                    if (!wrap.contains(e.target)) wrap.classList.remove('open');
                });

                document.addEventListener('keydown', (e) => {
                    if (e.key === 'Escape') wrap.classList.remove('open');
                });
            }

            const tip = wrap.querySelector('.quote-tooltip');
            if (tip) {
                const mailLabel = document.documentElement.lang === 'zh-CN' ? '发送邮件' : 'Email Us';
                tip.innerHTML = `
                    <img src="${data.brand.wechatQr}" alt="QR Code">
                    <a class="quote-mail" href="mailto:${email}">${mailLabel}</a>
                `;
            }
        }
    }

    function renderData(data) {
        if (data.pageTitle) document.title = data.pageTitle;

        if (data.brand) {
            const logoImg = document.querySelector('.top .logo');
            if (logoImg) {
                if (data.brand.logo) logoImg.src = data.brand.logo;
                if (data.brand.name) logoImg.alt = data.brand.name;
            }
            const tagEl = document.querySelector('.top .tag');
            if (tagEl && data.brand.tagline) tagEl.textContent = data.brand.tagline;
        }

        const navEl = document.getElementById('nav');
        if (navEl && Array.isArray(data.nav)) {
            navEl.innerHTML = data.nav.map(item =>
                typeof item === 'string'
                    ? `<a href="#home">${item}</a>`
                    : `<a href="${item.href}">${item.label}</a>`
            ).join('');
            if (topActions && window.innerWidth <= 650) {
                navEl.appendChild(topActions);
            }
        }

        const heroEl = document.querySelector('.hero');
        if (heroEl && data.hero) {
            const h = data.hero;
            heroEl.innerHTML = `
                <div class="hero-copy">
                    <div class="eyebrow">${h.eyebrow || ''}</div>
                    <h1>${h.title || ''}</h1>
                    ${(h.paragraphs || []).map(p => `<p>${p}</p>`).join('')}
                    <div class="actions">
                        <a class="btn" href="#products">${h.primaryBtn || ''}</a>
                        <a class="btn outline" href="#contact">${h.secondaryBtn || ''}</a>
                    </div>
                </div>
                <img class="hero-img" src="" alt="${h.imageAlt || ''}" />
            `;
        }

        const prodEl = document.getElementById('products');
        if (prodEl && data.products) {
            const p = data.products;
            prodEl.innerHTML = `
                <div class="eyebrow reveal">${p.eyebrow || ''}</div>
                <h2 class="reveal">${p.title || ''}</h2>
                <div class="grid products">
                    ${(p.items || []).map(item => `
                        <article class="tile reveal">
                            <img alt="${item.alt || item.title}" loading="lazy" src="" />
                            <div>
                                <h3>${item.title}</h3>
                                ${item.types ? `<p class="types">${item.types}</p>` : ''}
                                ${(item.description || []).map(d => `<p>${d}</p>`).join('')}
                                ${item.spec ? `<p class="spec">${item.spec}</p>` : ''}
                                <a class="product-link" href="#contact">${item.linkText || ''}</a>
                            </div>
                        </article>
                    `).join('')}
                </div>
            `;
        }

        const techEl = document.getElementById('technology');
        if (techEl && data.technology) {
            const t = data.technology;
            techEl.innerHTML = `
                <div class="eyebrow reveal">${t.eyebrow || ''}</div>
                <h2 class="reveal">${t.title || ''}</h2>
                <div class="grid machines">
                    ${(t.items || []).map(item => `
                        <article class="tile reveal">
                            <img alt="${item.alt || item.title}" loading="lazy" src="" />
                            <div>
                                <h3>${item.title}</h3>
                                <p>${item.description || ''}</p>
                            </div>
                        </article>
                    `).join('')}
                </div>
            `;
        }

        ['labels', 'industries', 'quality', 'about'].forEach(key => {
            const el = document.getElementById(key);
            const sec = data[key];
            if (el && sec) {
                el.innerHTML = `
                    <div class="eyebrow reveal">${sec.eyebrow || ''}</div>
                    <h2 class="reveal">${sec.title || ''}</h2>
                    ${sec.intro ? `<div class="intro reveal"><p>${sec.intro}</p></div>` : ''}
                    <div class="grid detail-grid">
                        ${(sec.items || []).map(item => `
                            <article class="detail reveal">
                                <h3>${item.title}</h3>
                                <p>${item.description}</p>
                            </article>
                        `).join('')}
                    </div>
                `;
            }
        });

        const wfEl = document.getElementById('workflow');
        if (wfEl && data.workflow) {
            const w = data.workflow;
            wfEl.innerHTML = `
                <div class="eyebrow reveal">${w.eyebrow || ''}</div>
                <h2 class="reveal">${w.title || ''}</h2>
                <div class="grid flow">
                    ${(w.steps || []).map(s => `
                        <div class="step reveal">
                            <b>${s.step}</b>
                            <h3>${s.title}</h3>
                            <p>${s.description}</p>
                        </div>
                    `).join('')}
                </div>
            `;
        }

        const benEl = document.getElementById('benefits');
        if (benEl && data.benefits) {
            const b = data.benefits;
            benEl.innerHTML = `
                <div class="eyebrow reveal">${b.eyebrow || ''}</div>
                <h2 class="reveal">${b.title || ''}</h2>
                <div class="grid benefits">
                    ${(b.items || []).map(item => `
                        <div class="benefit reveal">
                            <span><i data-lucide="${item.icon}"></i></span>
                            <h3>${item.title}</h3>
                            <p>${item.description}</p>
                        </div>
                    `).join('')}
                </div>
            `;
        }

        const faqSec = document.getElementById('faq');
        if (faqSec && Array.isArray(data.faq)) {
            faqSec.innerHTML = `
                <h2 class="reveal">${data.faqTitle || 'FAQ'}</h2>
                <div class="faq">
                    ${data.faq.map(item => `
                        <details class="reveal visible">
                            <summary>${item.question}</summary>
                            <p>${item.answer}</p>
                        </details>
                    `).join('')}
                </div>
            `;
        }

        const contactEl = document.getElementById('contact');
        if (contactEl && data.contact) {
            const c = data.contact;
            const fl = c.fields || {};
            contactEl.innerHTML = `
                <div class="eyebrow">${c.eyebrow || ''}</div>
                <h2>${c.title || ''}</h2>
                <p>${c.subtitle || ''}</p>
                <form>
                    <label>${fl.nameLabel || ''}<input name="name" type="text" placeholder="${fl.namePlaceholder || ''}" required></label>
                    <label>${fl.emailLabel || ''}<input name="email" type="email" placeholder="${fl.emailPlaceholder || ''}" required></label>
                    <label class="wide">${fl.subjectLabel || ''}<input name="subject" type="text" placeholder="${fl.subjectPlaceholder || ''}" required></label>
                    <label class="wide">${fl.descLabel || ''}<textarea name="description" rows="4" placeholder="${fl.descPlaceholder || ''}" required></textarea></label>
                    <button class="btn wide" type="submit">${c.submitText || ''}</button>
                    <p class="wide" id="status" role="status"></p>
                </form>
            `;
        }

        const footerEl = document.querySelector('footer');
        if (footerEl && data.footer) {
            const f = data.footer;
            const email = data.brand?.email || '';
            const phones = Array.isArray(data.brand?.phones) ? data.brand.phones : [];
            footerEl.innerHTML = `
                <div class="footer-wrap">
                    <div class="footer-col footer-brand">
                        <img src="${data.brand?.vertLogo || ''}" alt="${data.brand?.name || ''}" class="footer-logo">
                    </div>
                    <div class="footer-col">
                        <h4>${f.linksTitle || ''}</h4>
                        <ul>${(f.links || []).map(l => `<li><a href="${l.href}">${l.label}</a></li>`).join('')}</ul>
                    </div>
                    <div class="footer-col">
                        <h4>${f.contactTitle || ''}</h4>
                        <ul>
                            ${email ? `<li><a href="mailto:${email}">${email}</a></li>` : ''}
                            ${phones.map(p => `<li><a href="tel:${p.replace(/\s+/g, '')}">${p}</a></li>`).join('')}
                            ${f.address ? `<li>${f.address}</li>` : ''}
                        </ul>
                    </div>
                </div>
                <div class="footer-bottom">${f.copyright || ''}</div>
            `;
        }

        setupQuoteTooltip(data);
        setupContactForm(data);
        observeReveals();
        if (window.lucide) lucide.createIcons();
    }

    async function loadEnvConfig() {
        try {
            const res = await fetch('.env');
            if (!res.ok) return {};
            const text = await res.text();
            const env = {};
            text.split(/\r?\n/).forEach(line => {
                const trimmed = line.trim();
                if (!trimmed || trimmed.startsWith('#')) return;
                const eq = trimmed.indexOf('=');
                if (eq > 0) {
                    env[trimmed.slice(0, eq).trim()] = trimmed.slice(eq + 1).trim();
                }
            });
            return {
                publicKey: env.EMAILJS_PUBLIC_KEY,
                serviceId: env.EMAILJS_SERVICE_ID,
                templateId: env.EMAILJS_TEMPLATE_ID
            };
        } catch {
            return {};
        }
    }

    function setupContactForm(data) {
        const form = document.querySelector('#contact form');
        const statusEl = document.getElementById('status');
        if (!form) return;

        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            const isZh = document.documentElement.lang === 'zh-CN';
            const btn = form.querySelector('button[type="submit"], button:not([type])');
            const envCfg = await loadEnvConfig();
            const cfg = {
                publicKey: envCfg.publicKey || data.emailjs?.publicKey,
                serviceId: envCfg.serviceId || data.emailjs?.serviceId,
                templateId: envCfg.templateId || data.emailjs?.templateId
            };

            if (!cfg.publicKey || !cfg.serviceId || !cfg.templateId || cfg.publicKey.startsWith('YOUR_')) {
                if (statusEl) {
                    statusEl.textContent = isZh
                        ? '请先在 .env 中配置 EmailJS 的 EMAILJS_PUBLIC_KEY、EMAILJS_SERVICE_ID 和 EMAILJS_TEMPLATE_ID。'
                        : 'Please configure EMAILJS_PUBLIC_KEY, EMAILJS_SERVICE_ID, and EMAILJS_TEMPLATE_ID in .env.';
                }
                return;
            }

            if (btn) btn.disabled = true;
            if (statusEl) statusEl.textContent = isZh ? '正在发送...' : 'Sending...';

            try {
                emailjs.init({ publicKey: cfg.publicKey });
                await emailjs.sendForm(cfg.serviceId, cfg.templateId, form);
                if (statusEl) {
                    statusEl.textContent = isZh
                        ? '感谢您的询盘！我们已收到您的信息，将尽快与您联系。'
                        : 'Thank you! Your inquiry has been sent. We will respond shortly.';
                }
                form.reset();
            } catch (err) {
                console.error('EmailJS error:', err);
                if (statusEl) {
                    statusEl.textContent = isZh
                        ? '发送失败，请稍后重试或直接发送邮件至 sales@beijingamani.com。'
                        : 'Failed to send. Please try again or email sales@beijingamani.com directly.';
                }
            } finally {
                if (btn) btn.disabled = false;
            }
        });
    }

    function observeReveals() {
        const reveals = document.querySelectorAll('.reveal:not(.visible)');
        if ('IntersectionObserver' in window) {
            const io = new IntersectionObserver((entries) => {
                entries.forEach(e => {
                    if (e.isIntersecting) {
                        e.target.classList.add('visible');
                        io.unobserve(e.target);
                    }
                });
            }, { threshold: 0.08 });
            reveals.forEach(el => io.observe(el));
        } else {
            reveals.forEach(el => el.classList.add('visible'));
        }
    }

    let heroTimer = null;

    function startHeroFrameAnimation(imgEl, frames) {
        if (heroTimer) {
            clearInterval(heroTimer);
            heroTimer = null;
        }
        imgEl.src = frames[0];
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        // Preload frames
        frames.forEach(src => {
            const pre = new Image();
            pre.src = src;
        });

        let idx = 0;
        heroTimer = setInterval(() => {
            idx = (idx + 1) % frames.length;
            imgEl.src = frames[idx];
        }, 80);
    }

    function applyAssets(assets) {
        if (!assets) return;
        const logoImg = document.querySelector('.top .logo');
        if (logoImg && assets.brand?.logo) logoImg.src = assets.brand.logo;

        const heroImg = document.querySelector('.hero-img');
        if (heroImg) {
            if (Array.isArray(assets.heroFrames) && assets.heroFrames.length > 1) {
                startHeroFrameAnimation(heroImg, assets.heroFrames);
            } else if (assets.hero) {
                heroImg.src = assets.hero;
            }
        }

        if (Array.isArray(assets.products)) {
            document.querySelectorAll('.products .tile img').forEach((img, i) => {
                if (assets.products[i]) img.src = assets.products[i];
            });
        }

        if (Array.isArray(assets.machines)) {
            document.querySelectorAll('.machines .tile img').forEach((img, i) => {
                if (assets.machines[i]) img.src = assets.machines[i];
            });
        }
    }

    async function loadLanguage(lang) {
        const file = lang === 'zh' ? 'data.zh.json' : 'data.json';
        document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
        localStorage.setItem('amani_lang', lang);
        try {
            const [dataRes, assetRes] = await Promise.all([
                fetch(file),
                fetch('asset.json')
            ]);
            if (!dataRes.ok) throw new Error(`Failed to load ${file}`);
            const data = await dataRes.json();
            const assets = assetRes.ok ? await assetRes.json() : null;
            if (assets?.brand) {
                data.brand = { ...data.brand, ...assets.brand };
            }
            renderData(data);
            applyAssets(assets);
        } catch (err) {
            console.error(err);
        }
    }

    async function loadSeo() {
        try {
            const res = await fetch('seo.json');
            if (!res.ok) return;
            const seo = await res.json();
            const setMeta = (sel, attr, val) => {
                const el = document.querySelector(sel);
                if (el && val) el.setAttribute(attr, val);
            };
            if (seo.description) setMeta('meta[name="description"]', 'content', seo.description);
            if (seo.keywords) setMeta('meta[name="keywords"]', 'content', seo.keywords);
            if (seo.canonical) setMeta('link[rel="canonical"]', 'href', seo.canonical);
            if (seo.og) {
                setMeta('meta[property="og:title"]', 'content', seo.og.title);
                setMeta('meta[property="og:description"]', 'content', seo.og.description);
                setMeta('meta[property="og:url"]', 'content', seo.og.url);
                setMeta('meta[property="og:image"]', 'content', seo.og.image);
            }
            const ld = document.getElementById('seo-jsonld');
            if (ld && seo.jsonLd) ld.textContent = JSON.stringify(seo.jsonLd);
        } catch {
            // ignore
        }
    }

    loadSeo();
    const savedLang = localStorage.getItem('amani_lang') || 'zh';
    if (langSwitch) {
        langSwitch.value = savedLang;
        langSwitch.addEventListener('change', (e) => loadLanguage(e.target.value));
    }
    loadLanguage(savedLang);

    // Scroll reveal
    const reveals = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver((entries) => {
            entries.forEach(e => {
                if (e.isIntersecting) {
                    e.target.classList.add('visible');
                    io.unobserve(e.target);
                }
            });
        }, { threshold: 0.12 });
        reveals.forEach(el => io.observe(el));
    } else {
        reveals.forEach(el => el.classList.add('visible'));
    }
});
