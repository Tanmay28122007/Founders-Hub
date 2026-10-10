/**
 * FounderHub – main.js
 * Client-Side Discovery Engine, Filtering & Modal Controllers
 * Pure Vanilla JavaScript (Zero External Dependencies)
 */

document.addEventListener('DOMContentLoaded', () => {
    initFoundersFilter();
    initStartupsFilter();
    initOpportunitiesTabs();
    initModalSystem();
    initApplicationFormSubmission();
});

/* ==========================================================================
   1. Explore Founders Filtering & Search Engine
   ========================================================================== */
function initFoundersFilter() {
    const searchInput = document.getElementById('founder-search-input');
    const domainSelect = document.getElementById('founder-domain-select');
    const locationSelect = document.getElementById('founder-location-select');
    const clearBtn = document.getElementById('founder-clear-filters');
    const counterBadge = document.getElementById('founder-results-count');
    const founderCards = document.querySelectorAll('.founder-card');
    const emptyState = document.getElementById('founder-empty-state');

    if (!founderCards.length) return;

    function filterFounders() {
        const query = searchInput ? searchInput.value.toLowerCase().trim() : '';
        const domain = domainSelect ? domainSelect.value.toLowerCase() : '';
        const location = locationSelect ? locationSelect.value.toLowerCase() : '';

        let visibleCount = 0;

        founderCards.forEach(card => {
            const cardText = card.textContent.toLowerCase();
            const cardDomain = (card.getAttribute('data-domain') || '').toLowerCase();
            const cardLocation = (card.getAttribute('data-location') || '').toLowerCase();

            const matchesQuery = !query || cardText.includes(query);
            const matchesDomain = !domain || cardDomain.includes(domain);
            const matchesLocation = !location || cardLocation.includes(location);

            if (matchesQuery && matchesDomain && matchesLocation) {
                card.style.display = 'flex';
                visibleCount++;
            } else {
                card.style.display = 'none';
            }
        });

        if (counterBadge) {
            counterBadge.textContent = `Showing ${visibleCount} of ${founderCards.length} Founders`;
        }

        if (emptyState) {
            emptyState.style.display = visibleCount === 0 ? 'block' : 'none';
        }
    }

    if (searchInput) searchInput.addEventListener('input', filterFounders);
    if (domainSelect) domainSelect.addEventListener('change', filterFounders);
    if (locationSelect) locationSelect.addEventListener('change', filterFounders);

    if (clearBtn) {
        clearBtn.addEventListener('click', (e) => {
            e.preventDefault();
            if (searchInput) searchInput.value = '';
            if (domainSelect) domainSelect.value = '';
            if (locationSelect) locationSelect.value = '';
            filterFounders();
        });
    }

    filterFounders();
}

/* ==========================================================================
   2. Startup Ideas & Concepts Filter Engine
   ========================================================================== */
function initStartupsFilter() {
    const searchInput = document.getElementById('startup-search-input');
    const stageSelect = document.getElementById('startup-stage-select');
    const industrySelect = document.getElementById('startup-industry-select');
    const clearBtn = document.getElementById('startup-clear-filters');
    const counterBadge = document.getElementById('startup-results-count');
    const startupCards = document.querySelectorAll('.startup-project-card');
    const emptyState = document.getElementById('startup-empty-state');

    if (!startupCards.length) return;

    function filterStartups() {
        const query = searchInput ? searchInput.value.toLowerCase().trim() : '';
        const stage = stageSelect ? stageSelect.value.toLowerCase() : '';
        const industry = industrySelect ? industrySelect.value.toLowerCase() : '';

        let visibleCount = 0;

        startupCards.forEach(card => {
            const cardText = card.textContent.toLowerCase();
            const cardStage = (card.getAttribute('data-stage') || '').toLowerCase();
            const cardIndustry = (card.getAttribute('data-industry') || '').toLowerCase();

            const matchesQuery = !query || cardText.includes(query);
            const matchesStage = !stage || cardStage === stage;
            const matchesIndustry = !industry || cardIndustry === industry;

            if (matchesQuery && matchesStage && matchesIndustry) {
                card.style.display = 'flex';
                visibleCount++;
            } else {
                card.style.display = 'none';
            }
        });

        if (counterBadge) {
            counterBadge.textContent = `Showing ${visibleCount} of ${startupCards.length} Projects`;
        }

        if (emptyState) {
            emptyState.style.display = visibleCount === 0 ? 'block' : 'none';
        }
    }

    if (searchInput) searchInput.addEventListener('input', filterStartups);
    if (stageSelect) stageSelect.addEventListener('change', filterStartups);
    if (industrySelect) industrySelect.addEventListener('change', filterStartups);

    if (clearBtn) {
        clearBtn.addEventListener('click', (e) => {
            e.preventDefault();
            if (searchInput) searchInput.value = '';
            if (stageSelect) stageSelect.value = '';
            if (industrySelect) industrySelect.value = '';
            filterStartups();
        });
    }

    filterStartups();
}

/* ==========================================================================
   3. Opportunities Tab Switcher & Category Filter
   ========================================================================== */
function initOpportunitiesTabs() {
    const tabButtons = document.querySelectorAll('.opp-tab-btn');
    const oppCards = document.querySelectorAll('.opportunity-card');
    const categorySelect = document.getElementById('opp-category-select');
    const counterBadge = document.getElementById('opp-results-count');
    const emptyState = document.getElementById('opp-empty-state');

    if (!tabButtons.length || !oppCards.length) return;

    let currentStatus = 'ongoing';

    function filterOpportunities() {
        const category = categorySelect ? categorySelect.value.toLowerCase() : '';
        let visibleCount = 0;

        oppCards.forEach(card => {
            const cardStatus = (card.getAttribute('data-status') || '').toLowerCase();
            const cardCategory = (card.getAttribute('data-category') || '').toLowerCase();

            const matchesStatus = cardStatus === currentStatus;
            const matchesCategory = !category || cardCategory.includes(category);

            if (matchesStatus && matchesCategory) {
                card.style.display = 'flex';
                visibleCount++;
            } else {
                card.style.display = 'none';
            }
        });

        if (counterBadge) {
            const statusLabel = currentStatus.charAt(0).toUpperCase() + currentStatus.slice(1);
            counterBadge.textContent = `Showing ${visibleCount} ${statusLabel} Opportunities`;
        }

        if (emptyState) {
            emptyState.style.display = visibleCount === 0 ? 'block' : 'none';
        }
    }

    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            tabButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentStatus = btn.getAttribute('data-tab') || 'ongoing';
            filterOpportunities();
        });
    });

    if (categorySelect) {
        categorySelect.addEventListener('change', filterOpportunities);
    }

    filterOpportunities();
}

/* ==========================================================================
   4. Universal Interactive Modal System
   ========================================================================== */
function initModalSystem() {
    const modalOverlay = document.getElementById('fh-universal-modal');
    const modalTitle = document.getElementById('fh-modal-title');
    const modalBody = document.getElementById('fh-modal-body');
    const closeBtn = document.getElementById('fh-modal-close');

    if (!modalOverlay || !modalTitle || !modalBody) return;

    function closeModal() {
        modalOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) closeModal();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
            closeModal();
        }
    });

    // 4A. Express Interest in Collaborating Trigger
    document.addEventListener('click', (e) => {
        const target = e.target.closest('.btn-express-interest');
        if (target) {
            e.preventDefault();
            const founderName = target.getAttribute('data-founder-name') || 'Founder';
            const roleSeeking = target.getAttribute('data-founder-role') || 'Co-Founder';

            modalTitle.textContent = `Express Interest: Collaborate with ${founderName}`;
            modalBody.innerHTML = `
                <p style="font-size:0.95rem; color:var(--text-mid); margin-bottom:18px; line-height:1.6;">
                    Send an introduction to <strong style="color:var(--text-dark);">${founderName}</strong> regarding their <em style="color:var(--accent); font-weight:600;">${roleSeeking}</em> opening.
                </p>
                <form id="interest-form" onsubmit="handleFormSubmission(event, 'Collaboration proposal sent to ${founderName}!')">
                    <div class="form-group" style="margin-bottom:16px;">
                        <label style="font-size:0.88rem; font-weight:600; display:block; margin-bottom:6px; color:var(--text-dark);">Your Full Name <span style="color:var(--danger);">*</span></label>
                        <input type="text" required placeholder="e.g. Tanmay Anand" class="form-control" />
                    </div>
                    <div class="form-group" style="margin-bottom:16px;">
                        <label style="font-size:0.88rem; font-weight:600; display:block; margin-bottom:6px; color:var(--text-dark);">University / Institution Email <span style="color:var(--danger);">*</span></label>
                        <input type="email" required placeholder="e.g. student@institution.edu" class="form-control" />
                    </div>
                    <div class="form-group" style="margin-bottom:16px;">
                        <label style="font-size:0.88rem; font-weight:600; display:block; margin-bottom:6px; color:var(--text-dark);">Your Primary Skills &amp; Role Fit <span style="color:var(--danger);">*</span></label>
                        <input type="text" required placeholder="e.g. Growth Marketing, Flutter Development, UI/UX" class="form-control" />
                    </div>
                    <div class="form-group" style="margin-bottom:18px;">
                        <label style="font-size:0.88rem; font-weight:600; display:block; margin-bottom:6px; color:var(--text-dark);">Why do you want to collaborate? (Elevator Pitch) <span style="color:var(--danger);">*</span></label>
                        <textarea required rows="3" placeholder="Briefly explain what value you bring and your weekly availability..." class="form-control" style="resize:vertical;"></textarea>
                    </div>
                    <div style="display:flex; justify-content:flex-end; gap:12px; margin-top:20px;">
                        <button type="button" class="btn btn-secondary" onclick="document.getElementById('fh-universal-modal').classList.remove('active')">Cancel</button>
                        <button type="submit" class="btn btn-primary">Send Proposal &rarr;</button>
                    </div>
                </form>
            `;
            modalOverlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    });

    // 4B. Join This Startup Trigger
    document.addEventListener('click', (e) => {
        const target = e.target.closest('.btn-join-startup');
        if (target) {
            e.preventDefault();
            const startupName = target.getAttribute('data-startup-name') || 'Startup';
            const openRoles = target.getAttribute('data-startup-roles') || 'Contributor';

            modalTitle.textContent = `Apply to Join: ${startupName}`;
            modalBody.innerHTML = `
                <p style="font-size:0.95rem; color:var(--text-mid); margin-bottom:18px; line-height:1.6;">
                    Express your interest in joining <strong style="color:var(--text-dark);">${startupName}</strong>. Open roles: <span style="background:var(--accent-light); color:var(--accent); border:1px solid rgba(188, 84, 56, 0.3); padding:3px 10px; border-radius:var(--radius-full); font-weight:600; font-size:0.85rem; display:inline-flex; align-items:center; margin-left:4px;">${openRoles}</span>
                </p>
                <form id="join-form" onsubmit="handleFormSubmission(event, 'Application successfully submitted to ${startupName}!')">
                    <div class="form-group" style="margin-bottom:16px;">
                        <label style="font-size:0.88rem; font-weight:600; display:block; margin-bottom:6px; color:var(--text-dark);">Your Full Name <span style="color:var(--danger);">*</span></label>
                        <input type="text" required placeholder="e.g. Priyanshu Roy" class="form-control" />
                    </div>
                    <div class="form-group" style="margin-bottom:16px;">
                        <label style="font-size:0.88rem; font-weight:600; display:block; margin-bottom:6px; color:var(--text-dark);">Academic Email / Phone <span style="color:var(--danger);">*</span></label>
                        <input type="text" required placeholder="e.g. dev@college.edu or +91 98765 43210" class="form-control" />
                    </div>
                    <div class="form-group" style="margin-bottom:16px;">
                        <label style="font-size:0.88rem; font-weight:600; display:block; margin-bottom:6px; color:var(--text-dark);">Role You Wish to Take Up <span style="color:var(--danger);">*</span></label>
                        <input type="text" required value="${openRoles.split(',')[0].trim()}" class="form-control" />
                    </div>
                    <div class="form-group" style="margin-bottom:16px;">
                        <label style="font-size:0.88rem; font-weight:600; display:block; margin-bottom:6px; color:var(--text-dark);">GitHub / Portfolio Link</label>
                        <input type="url" placeholder="https://github.com/yourhandle" class="form-control" />
                    </div>
                    <div class="form-group" style="margin-bottom:18px;">
                        <label style="font-size:0.88rem; font-weight:600; display:block; margin-bottom:6px; color:var(--text-dark);">Relevant Experience &amp; Contributions</label>
                        <textarea rows="3" placeholder="Share any relevant projects, libraries, or previous hackathon work..." class="form-control" style="resize:vertical;"></textarea>
                    </div>
                    <div style="display:flex; justify-content:flex-end; gap:12px; margin-top:20px;">
                        <button type="button" class="btn btn-secondary" onclick="document.getElementById('fh-universal-modal').classList.remove('active')">Cancel</button>
                        <button type="submit" class="btn btn-primary">Submit Application &rarr;</button>
                    </div>
                </form>
            `;
            modalOverlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    });
}

/* ==========================================================================
   5. Form Handling & Toast Feedback
   ========================================================================== */
window.handleFormSubmission = function(event, successMessage) {
    event.preventDefault();
    const modalOverlay = document.getElementById('fh-universal-modal');
    if (modalOverlay) {
        modalOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }
    showToast(successMessage);
};

function showToast(message) {
    let container = document.querySelector('.fh-toast-container');
    if (!container) {
        container = document.createElement('div');
        container.className = 'fh-toast-container';
        document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = 'fh-toast';
    toast.innerHTML = `
        <span style="font-size:1.2rem;">&#10004;</span>
        <div style="flex:1;">
            <strong>Success</strong>
            <p style="font-size:0.84rem; margin:0; opacity:0.9;">${message}</p>
        </div>
    `;

    container.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(10px)';
        toast.style.transition = 'all 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 4000);
}

/* ==========================================================================
   6. Founder Application Submission Popup Modal
   ========================================================================== */
function initApplicationFormSubmission() {
    const appForm = document.getElementById('founder-application-form');
    const celebrationModal = document.getElementById('fh-celebration-modal');
    const celebrationClose = document.getElementById('fh-celebration-close');
    const celebrationDoneBtn = document.getElementById('btn-celebration-done');

    if (!appForm || !celebrationModal) return;

    function closeCelebration() {
        celebrationModal.classList.remove('active');
        document.body.style.overflow = '';
        appForm.reset();
    }

    if (celebrationClose) {
        celebrationClose.addEventListener('click', closeCelebration);
    }

    if (celebrationDoneBtn) {
        celebrationDoneBtn.addEventListener('click', closeCelebration);
    }

    celebrationModal.addEventListener('click', (e) => {
        if (e.target === celebrationModal) {
            closeCelebration();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && celebrationModal.classList.contains('active')) {
            closeCelebration();
        }
    });

    appForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Validate form controls
        if (!appForm.checkValidity()) {
            appForm.reportValidity();
            return;
        }

        // Display the celebratory congratulations popup
        celebrationModal.classList.add('active');
        document.body.style.overflow = 'hidden';

        showToast('Congratulations! Your application has been registered.');
    });
}

