// Category filter and dynamic year

const categoryButtons = document.querySelectorAll('.category-btn');
const projectCards = document.querySelectorAll('.project-card');

categoryButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const category = btn.dataset.category;

    categoryButtons.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');

    projectCards.forEach((card) => {
      if (category === 'all' || card.dataset.category === category) {
        card.style.display = 'flex';
      } else {
        card.style.display = 'none';
      }
    });
  });
});

// Set footer year
const yearSpan = document.getElementById('year');
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

// Modal: show project details with links + business impact
const modalBackdrop = document.getElementById('project-modal');
const modalTitle = document.getElementById('modal-title');
const modalProjectLink = document.getElementById('modal-project-link');
const modalWalkthroughLink = document.getElementById('modal-walkthrough-link');
const modalActions = document.querySelector('.modal-actions');
const modalBusinessImpact = document.getElementById('modal-business-impact');
const modalCloseBtn = document.getElementById('modal-close-btn');

const detailButtons = document.querySelectorAll('.project-details-btn');

detailButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const card = btn.closest('.project-card');
    if (!card) return;

    const title = card.dataset.title || 'Project';
    const projectLink = card.dataset.projectLink || '#';
    const walkthroughLink = card.dataset.youtubeLink;
    const businessImpact = card.dataset.businessImpact;

    modalTitle.textContent = title;
    modalProjectLink.href = projectLink;

    // Only show "Open Project Walk-through" when a real link is present.
    // Projects like the SQL project and the M&A engine keep their
    // walkthrough / write-up inside the linked repository instead.
    if (walkthroughLink && walkthroughLink.trim().length > 0) {
      modalWalkthroughLink.href = walkthroughLink;
      modalWalkthroughLink.style.display = '';
      modalActions.dataset.single = 'false';
    } else {
      modalWalkthroughLink.removeAttribute('href');
      modalWalkthroughLink.style.display = 'none';
      modalActions.dataset.single = 'true';
    }

    if (businessImpact && businessImpact.trim().length > 0) {
      modalBusinessImpact.textContent = businessImpact;
    } else {
      modalBusinessImpact.textContent =
        'Over here, write down the most profound business impact you can from this project, ' +
        'based on what you see when you open the project link. Talk about how it improves ' +
        'decision-making, reduces manual work, surfaces risks, or reveals new opportunities.';
    }

    modalBackdrop.classList.add('open');
  });
});

function closeModal() {
  modalBackdrop.classList.remove('open');
}

modalCloseBtn.addEventListener('click', closeModal);

// Close on backdrop click
modalBackdrop.addEventListener('click', (e) => {
  if (e.target === modalBackdrop) {
    closeModal();
  }
});

// Close on ESC key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeModal();
  }
});