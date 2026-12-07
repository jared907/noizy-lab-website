const mast = document.querySelector('.mast');
const sectionLinks = [...document.querySelectorAll('.page-nav a')];
const sections = sectionLinks.map(link => document.getElementById(link.hash.slice(1)));
let framePending = false;

function updateCurrentSection() {
  framePending = false;
  const mastBottom = mast.getBoundingClientRect().bottom;
  const readingLine = mastBottom + window.innerHeight * 0.22;
  const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  let current;
  if (atEnd) {
    // Anchors near the footer can land at the same scroll position.
    const target = sections.find(section => `#${section.id}` === window.location.hash);
    const targetTop = target?.getBoundingClientRect().top;
    current = targetTop >= mastBottom && targetTop < window.innerHeight ? target : sections.at(-1);
  } else {
    for (const section of sections) {
      if (section.getBoundingClientRect().top > readingLine) break;
      current = section;
    }
  }
  sectionLinks.forEach((link, index) => {
    if (sections[index] === current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}

function scheduleSectionUpdate() {
  if (framePending) return;
  framePending = true;
  requestAnimationFrame(updateCurrentSection);
}

window.addEventListener('scroll', scheduleSectionUpdate, { passive: true });
window.addEventListener('resize', scheduleSectionUpdate);
window.addEventListener('hashchange', scheduleSectionUpdate);
window.addEventListener('pageshow', scheduleSectionUpdate);
updateCurrentSection();

const copyEmail = document.querySelector('.copy-email');
if (navigator.clipboard?.writeText) {
  copyEmail.hidden = false;
  const email = document.querySelector('.email');
  const status = document.querySelector('.copy-status');
  let clearStatus;
  copyEmail.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(email.textContent.trim());
      status.textContent = 'Email copied.';
    } catch {
      status.textContent = 'Select the address above to copy it.';
    }
    clearTimeout(clearStatus);
    clearStatus = setTimeout(() => { status.textContent = ''; }, 5000);
  });
}
