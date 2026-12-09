function handleCampaign(event) {
    event.preventDefault();

    const title = document.getElementById('p-title').value.trim();
    const categorySelect = document.getElementById('p-cat');
    const category = categorySelect.value;
    const categoryLabel = categorySelect.options[categorySelect.selectedIndex].text;
    const budget = Number(document.getElementById('p-budget').value);

    let isValid = true;

    if(!title) {
        document.getElementById('title-group').classList.add('error');
        isValid = false;
    } 
    else 
        document.getElementById('title-group').classList.remove('error');

    if(!budget || budget < 100) {
        document.getElementById('budget-group').classList.add('error');
        isValid = false;
    } else 
        document.getElementById('budget-group').classList.remove('error');

    if(isValid) {
        const draftData = {
            title,
            category,
            categoryLabel,
            budget
        };

        sessionStorage.setItem('ginger_mock_draft', JSON.stringify(draftData));
        document.getElementById('draft-modal').classList.add('active');
    }
}