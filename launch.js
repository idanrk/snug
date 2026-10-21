// The launch gift: an App Store offer code for a free month of Snug Club Monthly (offer "Launch list
// gift"; the custom code SNUGEARLY, 25,000 codes). Before Oct 20 it went to people who joined the launch
// list; since Snug came out it sits open on the home page, with a copy button and a share button.
(() => {
  const code = document.getElementById("code");
  if (!code) return;

  const copy = document.getElementById("copy");
  copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(code.textContent);
      copy.textContent = "Copied";
      setTimeout(() => { copy.textContent = "Copy"; }, 1800);
    } catch {
      getSelection().selectAllChildren(code); // no clipboard: select it for a manual copy
    }
  });

  // Pass the gift on: the share sheet on phones, a copied link elsewhere.
  const share = document.getElementById("gift-share");
  share.addEventListener("click", async () => {
    const url = "https://snugpuzzle.com/#launch";
    try {
      if (navigator.share) {
        await navigator.share({ title: "Snug", text: "Snug, a cozy daily logic puzzle, is out on iPhone. Its launch gift is a free month of Snug Club.", url });
      } else {
        await navigator.clipboard.writeText(url);
        share.textContent = "Link copied";
        setTimeout(() => { share.textContent = "Send a friend the gift"; }, 1800);
      }
    } catch { /* closed the share sheet */ }
  });
})();
