function saveSettings(e) {

    e.preventDefault();

    const domainListText = document.getElementById('domain-list').value;
    const titleListText = document.getElementById('title-list').value;

    const domainExclusionList = domainListText.split('\n').map(item => item.trim()).filter(Boolean);
    const titleExclusionList = titleListText.split('\n').map(item => item.trim()).filter(Boolean);

    browser.storage.sync.set({
        domainExclusionList,
        titleExclusionList
    }).then(() => {
        const status = document.getElementById('status');
        status.textContent = 'Settings Saved!';
        status.style.color = 'green';
        status.style.opacity = '1';
        setTimeout(() => {
            status.style.opacity = '0';
        }, 2000);
    }).catch(error => {
        console.error("Error saving settings:", error);
        const status = document.getElementById('status');
        status.textContent = 'Error saving settings!';
        status.style.color = 'red';
        status.style.opacity = '1';
    });
}

function loadSettings() {
    browser.storage.sync.get(['domainExclusionList', 'titleExclusionList']).then(result => {
        document.getElementById('domain-list').value = (result.domainExclusionList || []).join('\n');
        document.getElementById('title-list').value = (result.titleExclusionList || []).join('\n');
    }).catch(error => {
        console.error("Error loading settings:", error);
    });
}

document.addEventListener('DOMContentLoaded', loadSettings);
document.getElementById('save-button').addEventListener('click', saveSettings);