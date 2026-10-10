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
                <p style="font-size:0.95rem; color:#cbd5e1; margin-bottom:18px; line-height:1.6;">
                    Send an introduction to <strong style="color:#ffffff;">${founderName}</strong> regarding their <em style="color:#818cf8;">${roleSeeking}</em> opening.
                </p>
                <form id="interest-form" onsubmit="handleFormSubmission(event, 'Collaboration proposal sent to ${founderName}!')">
                    <div class="form-group" style="margin-bottom:16px;">
                        <label style="font-size:0.88rem; font-weight:600; display:block; margin-bottom:6px; color:#f1f5f9;">Your Full Name <span style="color:#f43f5e;">*</span></label>
                        <input type="text" required placeholder="e.g. Tanmay Anand" class="form-control" style="width:100%; padding:11px 14px; border:1.5px solid #334155; border-radius:8px; background:#141f35; color:#ffffff; font-size:0.95rem;" />
                    </div>
                    <div class="form-group" style="margin-bottom:16px;">
                        <label style="font-size:0.88rem; font-weight:600; display:block; margin-bottom:6px; color:#f1f5f9;">University / Institution Email <span style="color:#f43f5e;">*</span></label>
                        <input type="email" required placeholder="e.g. student@institution.edu" class="form-control" style="width:100%; padding:11px 14px; border:1.5px solid #334155; border-radius:8px; background:#141f35; color:#ffffff; font-size:0.95rem;" />
                    </div>
                    <div class="form-group" style="margin-bottom:16px;">
                        <label style="font-size:0.88rem; font-weight:600; display:block; margin-bottom:6px; color:#f1f5f9;">Your Primary Skills &amp; Role Fit <span style="color:#f43f5e;">*</span></label>
                        <input type="text" required placeholder="e.g. Growth Marketing, Flutter Development, UI/UX" class="form-control" style="width:100%; padding:11px 14px; border:1.5px solid #334155; border-radius:8px; background:#141f35; color:#ffffff; font-size:0.95rem;" />
                    </div>
                    <div class="form-group" style="margin-bottom:18px;">
                        <label style="font-size:0.88rem; font-weight:600; display:block; margin-bottom:6px; color:#f1f5f9;">Why do you want to collaborate? (Elevator Pitch) <span style="color:#f43f5e;">*</span></label>
                        <textarea required rows="3" placeholder="Briefly explain what value you bring and your weekly availability..." class="form-control" style="width:100%; padding:11px 14px; border:1.5px solid #334155; border-radius:8px; background:#141f35; color:#ffffff; font-size:0.95rem; resize:vertical;"></textarea>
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
                <p style="font-size:0.95rem; color:#cbd5e1; margin-bottom:18px; line-height:1.6;">
                    Express your interest in joining <strong style="color:#ffffff;">${startupName}</strong>. Open roles: <span style="background:rgba(99, 102, 241, 0.2); color:#c7d2fe; border:1px solid rgba(99, 102, 241, 0.5); padding:3px 10px; border-radius:6px; font-weight:600; font-size:0.85rem; display:inline-flex; align-items:center; margin-left:4px;">${openRoles}</span>
                </p>
                <form id="join-form" onsubmit="handleFormSubmission(event, 'Application successfully submitted to ${startupName}!')">
                    <div class="form-group" style="margin-bottom:16px;">
                        <label style="font-size:0.88rem; font-weight:600; display:block; margin-bottom:6px; color:#f1f5f9;">Your Full Name <span style="color:#f43f5e;">*</span></label>
                        <input type="text" required placeholder="e.g. Priyanshu Roy" class="form-control" style="width:100%; padding:11px 14px; border:1.5px solid #334155; border-radius:8px; background:#141f35; color:#ffffff; font-size:0.95rem;" />
                    </div>
                    <div class="form-group" style="margin-bottom:16px;">
                        <label style="font-size:0.88rem; font-weight:600; display:block; margin-bottom:6px; color:#f1f5f9;">Academic Email / Phone <span style="color:#f43f5e;">*</span></label>
                        <input type="text" required placeholder="e.g. dev@college.edu or +91 98765 43210" class="form-control" style="width:100%; padding:11px 14px; border:1.5px solid #334155; border-radius:8px; background:#141f35; color:#ffffff; font-size:0.95rem;" />
                    </div>
                    <div class="form-group" style="margin-bottom:16px;">
                        <label style="font-size:0.88rem; font-weight:600; display:block; margin-bottom:6px; color:#f1f5f9;">Role You Wish to Take Up <span style="color:#f43f5e;">*</span></label>
                        <input type="text" required value="${openRoles.split(',')[0].trim()}" class="form-control" style="width:100%; padding:11px 14px; border:1.5px solid #334155; border-radius:8px; background:#141f35; color:#ffffff; font-size:0.95rem; font-weight:500;" />
                    </div>
                    <div class="form-group" style="margin-bottom:16px;">
                        <label style="font-size:0.88rem; font-weight:600; display:block; margin-bottom:6px; color:#f1f5f9;">GitHub / Portfolio Link</label>
                        <input type="url" placeholder="https://github.com/yourhandle" class="form-control" style="width:100%; padding:11px 14px; border:1.5px solid #334155; border-radius:8px; background:#141f35; color:#ffffff; font-size:0.95rem;" />
                    </div>
                    <div class="form-group" style="margin-bottom:18px;">
                        <label style="font-size:0.88rem; font-weight:600; display:block; margin-bottom:6px; color:#f1f5f9;">Relevant Experience &amp; Contributions</label>
                        <textarea rows="3" placeholder="Share any relevant projects, libraries, or previous hackathon work..." class="form-control" style="width:100%; padding:11px 14px; border:1.5px solid #334155; border-radius:8px; background:#141f35; color:#ffffff; font-size:0.95rem; resize:vertical;"></textarea>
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
