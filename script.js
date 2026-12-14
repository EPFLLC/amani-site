document.addEventListener('DOMContentLoaded', () => {
    document.documentElement.classList.add('js');

    // Mobile menu toggle
    const menuBtn = document.querySelector('.menu');
    const nav = document.querySelector('nav');
    if (menuBtn && nav) {
        menuBtn.addEventListener('click', () => nav.classList.toggle('open'));
    }

    const langSwitch = document.getElementById('lang-switch');
    const quoteBtn = document.querySelector('.top .quote');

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
        }

        const heroEl = document.querySelector('.hero');
        if (heroEl && data.heroHtml) {
            heroEl.innerHTML = data.heroHtml;
        }

        if (data.sections) {
            Object.entries(data.sections).forEach(([id, html]) => {
                const sec = document.getElementById(id);
                if (sec) sec.innerHTML = html;
            });
        }

        const footerEl = document.querySelector('footer');
        if (footerEl && data.footerHtml) {
            footerEl.innerHTML = data.footerHtml;
        }

        const faqEl = document.querySelector('.faq');
        if (faqEl && Array.isArray(data.faq) && data.faq.length) {
            faqEl.innerHTML = data.faq.map(item => `
                <details class="reveal visible">
                    <summary>${item.question}</summary>
                    <p>${item.answer}</p>
                </details>
            `).join('');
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
        localStorage.setItem('fix_site_lang', lang);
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

    const savedLang = localStorage.getItem('fix_site_lang') || 'zh';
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
