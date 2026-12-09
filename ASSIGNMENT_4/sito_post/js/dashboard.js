document.addEventListener('DOMContentLoaded', () => {
    const rawDraft = sessionStorage.getItem('ginger_mock_draft');
    if(!rawDraft) 
        return;

    sessionStorage.removeItem('ginger_mock_draft');

    const draft = JSON.parse(rawDraft);
    const titleEl = document.getElementById('campaign-title');
    const budgetEl = document.getElementById('campaign-budget');
    const descEl = document.getElementById('campaign-desc');
    const step1Circle = document.getElementById('step-1-circle');
    const step2Circle = document.getElementById('step-2-circle');

    if(titleEl) {
        titleEl.textContent = draft.title;
        titleEl.style.color = 'var(--dark-blue)';
        titleEl.style.fontWeight = 'bold';
    }

    if(budgetEl && draft.budget !== undefined && draft.budget !== null) {
        budgetEl.textContent = Number(draft.budget);
        budgetEl.style.color = 'var(--dark-blue)';
        budgetEl.style.fontWeight = 'bold';
    }

    if(descEl) {
        descEl.textContent = draft.category;
        descEl.style.color = 'var(--dark-blue)';
        descEl.style.fontWeight = 'bold';
    }

    [step1Circle, step2Circle].forEach((circle) => {
        if(circle) {
            circle.style.backgroundColor = 'var(--success-green)';
            circle.style.color = '#ffffff';
        }
    });
});