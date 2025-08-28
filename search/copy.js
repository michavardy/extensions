document.getElementById('find').addEventListener('click', async () => {
    const regexString = document.getElementById('regex').value;
    chrome.tabs.query({ active: true, currentWindow: true }, ([tab]) => {
      chrome.scripting.executeScript({
        target: { tabId: tab.id },
        func: findAndHighlight,
        args: [regexString]
      });
    });
  });
  
  function findAndHighlight(regexString) {
    try {
      const regex = new RegExp(regexString, "i");
      const walker = document.createTreeWalker(
        document.body,
        NodeFilter.SHOW_TEXT,
        {
          acceptNode: node => regex.test(node.textContent) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP
        }
      );
  
      const node = walker.nextNode();
      if (node) {
        const range = document.createRange();
        range.selectNodeContents(node);
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
        node.parentElement.scrollIntoView({ behavior: "smooth", block: "center" });
  
        // Optional: highlight match
        const span = document.createElement("mark");
        span.textContent = node.textContent;
        node.parentNode.replaceChild(span, node);
      } else {
        alert("No match found.");
      }
    } catch (e) {
      alert("Invalid regex.");
    }
  }
  