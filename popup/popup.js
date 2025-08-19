document.addEventListener('DOMContentLoaded', async () => {
    const checkbox = document.getElementById('exclude-checkbox');
    const label = document.getElementById('exclude-label');
    const domainDisplay = document.getElementById('current-domain');
    const controlContainer = document.getElementById('control-container');
    const errorMessage = document.getElementById('error-message');

    let currentDomain = null;

    try {
        const [activeTab] = await browser.tabs.query({ active: true, currentWindow: true });
        
        const url = new URL(activeTab.url);
        currentDomain = url.hostname;
        domainDisplay.textContent = currentDomain;

        const { domainExclusionList = [] } = await browser.storage.sync.get('domainExclusionList');
        
        const isExcluded = domainExclusionList.includes(currentDomain);
        checkbox.checked = isExcluded;

    } catch (error) {
        controlContainer.style.display = 'none';
        errorMessage.style.display = 'block';
        domainDisplay.textContent = 'N/A';
        console.log("Tabby Tamer: Not a standard HTTP/S page.");
        return;
    }

    checkbox.addEventListener('change', async (event) => {
        try {
            const { domainExclusionList = [] } = await browser.storage.sync.get('domainExclusionList');
            const exclusionSet = new Set(domainExclusionList);

            if (event.target.checked) {
                exclusionSet.add(currentDomain);
            } else {
                exclusionSet.delete(currentDomain);
            }

            const updatedList = Array.from(exclusionSet);
            await browser.storage.sync.set({ domainExclusionList: updatedList });

        } catch (storageError) {
            console.error("Tabby Tamer: Error saving exclusion list.", storageError);
        }
    });
});