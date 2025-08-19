async function mergeTabs() {
  try {
    const currentWindow = await browser.windows.getCurrent();

    const allWindows = await browser.windows.getAll({ windowTypes: ['normal'] });
    const otherWindows = allWindows.filter(win => win.id !== currentWindow.id);

    if (otherWindows.length === 0) {
      console.log("Tabby Tamer: No other windows to merge.");
      return;
    }

    const {
      domainExclusionList = [],
      titleExclusionList = []
    } = await browser.storage.sync.get(['domainExclusionList', 'titleExclusionList']);
    
    const domainExclusionSet = new Set(domainExclusionList);
    const lowerCaseTitleExclusions = titleExclusionList.map(t => t.toLowerCase()).filter(Boolean);

    for (const otherWindow of otherWindows) {
      const tabsToMove = await browser.tabs.query({ windowId: otherWindow.id });

      for (const tab of tabsToMove) {
        if (tab.pinned) {
          continue;
        }

        let isExcluded = false;

        try {
          const url = new URL(tab.url);
          if (domainExclusionSet.has(url.hostname)) {
            isExcluded = true;
          }
        } catch (error) {
        }

        if (!isExcluded && tab.title) {
          const lowerCaseTitle = tab.title.toLowerCase();
          if (lowerCaseTitleExclusions.some(substring => lowerCaseTitle.includes(substring))) {
            isExcluded = true;
          }
        }
        
        if (!isExcluded) {
          try {
            await browser.tabs.move(tab.id, {
              windowId: currentWindow.id,
              index: -1
            });
          } catch (moveError) {
            console.error(`Tabby Tamer: Could not move tab ${tab.id}. It might have been closed.`, moveError);
          }
        }
      }
    }
    console.log("Tabby Tamer: Merging complete.");
  } catch (error) {
    console.error("Tabby Tamer: An error occurred during the merge operation.", error);
  }
}

async function togglePin() {
  try {
    const [activeTab] = await browser.tabs.query({ active: true, currentWindow: true });

    if (activeTab) {
      const newPinState = !activeTab.pinned;
      await browser.tabs.update(activeTab.id, { pinned: newPinState });
      console.log(`Tabby Tamer: Toggled pin for tab ${activeTab.id}. New state: ${newPinState}`);
    } else {
      console.log("Tabby Tamer: No active tab found to toggle pin.");
    }
  } catch (error) {
    console.error("Tabby Tamer: An error occurred while toggling the pin.", error);
  }
}

browser.commands.onCommand.addListener((command) => {
  switch (command) {
    case "merge-tabs":
      mergeTabs();
      break;
    case "toggle-pin":
      togglePin();
      break;
  }
});