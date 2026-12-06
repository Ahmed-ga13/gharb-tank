/*=============== SHOW / HIDE MENU ===============*/
const navMenu = document.getElementById('nav-menu');
const navToggle = document.getElementById('nav-toggle');
const navClose = document.getElementById('nav-close');

if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.add('show-menu');
    });
}

if (navClose) {
    navClose.addEventListener('click', () => {
        navMenu.classList.remove('show-menu');
    });
}

/*=============== REMOVE MENU MOBILE & ACTIVE LINK ON CLICK ===============*/
const navLinks = document.querySelectorAll('.nav__link');

navLinks.forEach((link) => {
    link.addEventListener('click', () => {
        navLinks.forEach((el) => el.classList.remove('active-link'));
        link.classList.add('active-link');
        if (navMenu) navMenu.classList.remove('show-menu');
    });
});

/*=============== SCROLL SECTIONS ACTIVE LINK ===============*/
const sections = document.querySelectorAll('section[id]');

function scrollActive() {
    const scrollY = window.scrollY;
    const isAtBottom = window.innerHeight + scrollY >= document.documentElement.scrollHeight - 40;

    if (isAtBottom) {
        navLinks.forEach((el) => el.classList.remove('active-link'));
        const lastLink = document.querySelector('.nav__link[href="#contact"]');
        if (lastLink) lastLink.classList.add('active-link');
        return;
    }

    sections.forEach((current) => {
        const sectionHeight = current.offsetHeight;
        const sectionTop = current.offsetTop - 140;
        const sectionId = current.getAttribute('id');
        const targetLink = document.querySelector(`.nav__link[href="#${sectionId}"]`);

        if (targetLink) {
            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                navLinks.forEach((el) => el.classList.remove('active-link'));
                targetLink.classList.add('active-link');
            }
        }
    });
}

window.addEventListener('scroll', scrollActive, { passive: true });
scrollActive();

/*=============== CHANGE HEADER BACKGROUND ===============*/
const header = document.getElementById('header');

window.addEventListener('scroll', () => {
    if (window.scrollY >= 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
}, { passive: true });

/*=============== SCROLL REVEAL ANIMATION ===============*/
if (typeof ScrollReveal !== 'undefined') {
    const sr = ScrollReveal({
        origin: 'top',
        distance: '40px',
        duration: 1200,
        delay: 200,
    });

    sr.reveal('.reveal-top', { origin: 'top' });
    sr.reveal('.reveal-bottom', { origin: 'bottom' });
    sr.reveal('.reveal-right', { origin: 'right' });
    sr.reveal('.reveal-left', { origin: 'left' });
    sr.reveal('.zoom-in', { scale: 0.9 });
}

/*=============== DASHBOARD TABS & INTERACTIONS ===============*/
const sidebarItems = document.querySelectorAll('.sidebar__item');
const dashboardPanels = document.querySelectorAll('.dashboard__panel');

sidebarItems.forEach((item) => {
    item.addEventListener('click', () => {
        const targetTab = item.getAttribute('data-tab');

        sidebarItems.forEach((el) => el.classList.remove('active'));
        dashboardPanels.forEach((panel) => panel.classList.remove('active'));

        item.classList.add('active');
        const targetPanel = document.getElementById(`panel-${targetTab}`);
        if (targetPanel) {
            targetPanel.classList.add('active');
        }
    });
});

/* Toggle Task Completion */
const taskItems = document.querySelectorAll('.task__item');
taskItems.forEach((task) => {
    task.addEventListener('click', () => {
        const isCompleted = task.classList.toggle('completed');
        const statusEl = task.querySelector('.task__status');
        const iconEl = task.querySelector('.task__check i');

        if (statusEl) {
            statusEl.textContent = isCompleted ? 'مكتمل' : 'جاري';
        }
        if (iconEl) {
            iconEl.className = isCompleted ? 'fa-solid fa-check' : 'fa-solid fa-spinner';
        }
    });
});

/* Toggle Settings Switches */
const toggleBtns = document.querySelectorAll('.toggle__btn');
toggleBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
        btn.classList.toggle('active');
    });
});

/*=============== RENDER PROJECTS & FILTER TABS ===============*/
if (typeof projectsData !== 'undefined') {
    Object.entries(projectsData).forEach(([category, items]) => {
        const gridEl = document.getElementById(`works-${category}`);
        if (!gridEl) return;

        gridEl.innerHTML = items
            .map((project, index) => {
                const cardClass = `card__${(index % 5) + 1}`;
                const previewContent = project.image
                    ? `<img src="${project.image}" alt="${project.title}" loading="lazy" decoding="async">`
                    : '';
                const previewClass = project.image ? '' : project.previewColor || 'preview__blue';

                return `
                    <article class="work__card ${cardClass}">
                        <div class="card__preview ${previewClass}">
                            ${previewContent}
                        </div>
                        <div class="card__footer">
                            <div class="card__info">
                                <h3>${project.title}</h3>
                                <span>${project.category}</span>
                            </div>
                            <a href="${project.link || '#'}" class="card__arrow" aria-label="${project.title}">
                                <i class="fa-solid fa-arrow-left"></i>
                            </a>
                        </div>
                    </article>
                `;
            })
            .join('');
    });
}

const filterBtns = document.querySelectorAll('.filter__btn');
const worksGrids = document.querySelectorAll('.works__grid');

filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
        const targetFilter = btn.getAttribute('data-filter');

        filterBtns.forEach((el) => el.classList.remove('active'));
        worksGrids.forEach((grid) => grid.classList.remove('active'));

        btn.classList.add('active');
        const targetGrid = document.getElementById(`works-${targetFilter}`);
        if (targetGrid) {
            targetGrid.classList.add('active');
        }
    });
});

/*=============== PROCESS TIMELINE SCROLL ANIMATION ===============*/
const processSection = document.getElementById('process');
const processSteps = document.querySelectorAll('.process__step');
const timelineProgress = document.getElementById('timeline-progress');

if (processSection && processSteps.length > 0) {
    const stepThresholds = [0, 0.2, 0.4, 0.6, 0.8, 0.95];

    const updateProcessTimeline = () => {
        const rect = processSection.getBoundingClientRect();
        const windowHeight = window.innerHeight;
        const progress = Math.min(
            Math.max((windowHeight * 0.7 - rect.top) / (rect.height * 0.65), 0),
            1
        );

        if (timelineProgress) {
            timelineProgress.style.width = `${progress * 100}%`;
        }

        processSteps.forEach((step, index) => {
            if (index === 0 || progress >= stepThresholds[index]) {
                step.classList.add('active');
            } else {
                step.classList.remove('active');
            }
        });
    };

    window.addEventListener('scroll', updateProcessTimeline, { passive: true });
    updateProcessTimeline();
}

/*=============== CUSTOM SELECT ===============*/
const customSelects = document.querySelectorAll('.custom__select');

customSelects.forEach((select) => {
    const trigger = select.querySelector('.select__trigger');
    const label = select.querySelector('.select__label');
    const options = select.querySelectorAll('.select__option');
    const hiddenInput = select.querySelector('input[type="hidden"]');

    trigger.addEventListener('click', (e) => {
        e.stopPropagation();
        customSelects.forEach((other) => {
            if (other !== select) other.classList.remove('open');
        });
        select.classList.toggle('open');
    });

    options.forEach((option) => {
        option.addEventListener('click', () => {
            options.forEach((opt) => opt.classList.remove('selected'));
            option.classList.add('selected');

            label.textContent = option.textContent;
            trigger.classList.add('has__value');
            select.classList.remove('error', 'open');

            if (hiddenInput) {
                hiddenInput.value = option.getAttribute('data-value');
            }
        });
    });
});

document.addEventListener('click', () => {
    customSelects.forEach((select) => select.classList.remove('open'));
});

/*=============== CONTACT FORM & SUCCESS POPUP ===============*/
const contactForm = document.getElementById('contact-form');
const contactFormContent = document.getElementById('contact-form-content');
const contactPopup = document.getElementById('contact-popup');
const contactCountdown = document.getElementById('contact-countdown');
const popupResetBtn = document.getElementById('popup-reset-btn');
let countdownTimer = null;

function resetContactForm() {
    if (countdownTimer) {
        clearInterval(countdownTimer);
        countdownTimer = null;
    }

    if (contactPopup) contactPopup.classList.remove('active');
    if (contactFormContent) contactFormContent.classList.remove('hidden');
    if (contactForm) contactForm.reset();

    customSelects.forEach((select) => {
        const trigger = select.querySelector('.select__trigger');
        const label = select.querySelector('.select__label');
        const hiddenInput = select.querySelector('input[type="hidden"]');
        const options = select.querySelectorAll('.select__option');
        const type = select.getAttribute('data-select');

        options.forEach((opt) => opt.classList.remove('selected'));
        trigger.classList.remove('has__value');
        if (hiddenInput) hiddenInput.value = '';
        label.textContent = type === 'service' ? 'اختر الخدمة المناسبة' : 'حدد ميزانيتك التقريبية';
    });
}

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        let hasSelectError = false;
        customSelects.forEach((select) => {
            const hiddenInput = select.querySelector('input[type="hidden"]');
            if (!hiddenInput || !hiddenInput.value) {
                select.classList.add('error');
                hasSelectError = true;
            }
        });

        if (hasSelectError) return;

        const submitBtn = contactForm.querySelector('.submit__btn');
        const originalBtnText = submitBtn ? submitBtn.textContent : 'إرسال طلب المشروع';

        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.textContent = 'جاري الإرسال...';
        }

        const payload = {
            name: document.getElementById('full-name')?.value || '',
            email: document.getElementById('email')?.value || '',
            phone: document.getElementById('phone')?.value || '',
            service: document.getElementById('service-input')?.value || '',
            budget: document.getElementById('budget-input')?.value || '',
            message: document.getElementById('project-details')?.value || '',
            _subject: 'طلب مشروع جديد - موقع غرب تانك',
            _template: 'table',
        };

        try {
            const response = await fetch('https://formsubmit.co/ajax/gharbtank@gmail.com', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Accept: 'application/json',
                },
                body: JSON.stringify(payload),
            });

            if (!response.ok) {
                throw new Error('Failed to send message');
            }

            contactFormContent.classList.add('hidden');
            contactPopup.classList.add('active');

            let secondsLeft = 5;
            if (contactCountdown) contactCountdown.textContent = secondsLeft;

            countdownTimer = setInterval(() => {
                secondsLeft -= 1;
                if (contactCountdown) contactCountdown.textContent = secondsLeft;

                if (secondsLeft <= 0) {
                    resetContactForm();
                }
            }, 1000);
        } catch (error) {
            alert('حدث خطأ أثناء إرسال الطلب، يرجى المحاولة مرة أخرى.');
        } finally {
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.textContent = originalBtnText;
            }
        }
    });
}

if (popupResetBtn) {
    popupResetBtn.addEventListener('click', resetContactForm);
}




