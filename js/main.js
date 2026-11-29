/**
 * ColorOS 16.1 for Galaxy A70 (OnePlus 13 Port)
 * Main Interactive Script
 */

document.addEventListener('DOMContentLoaded', () => {
  initBouncyBadge();
  initMockupClock();
  initShowcaseTabs();
  initDownloadModal();
  initChecksumCopy();
  initFaqAccordion();
  initMockupParallax();
  initAquaCapsule();
});

/**
 * 1. Bouncy "A70" Hero Badge Pop-up
 * Pops up energetically on load with spring physics, and allows users to re-trigger.
 */
function initBouncyBadge() {
  const badge = document.getElementById('bouncyBadge');
  const replayBtn = document.getElementById('replayBounceBtn');

  if (!badge) return;

  function triggerBounce() {
    badge.classList.remove('is-bouncing');
    // Force DOM reflow to restart CSS animation
    void badge.offsetWidth;
    badge.classList.add('is-bouncing');
    showToast('🚀 Galaxy A70 Edition — Re-bounced!');
  }

  badge.addEventListener('click', (e) => {
    // If clicked on the replay icon or badge itself
    triggerBounce();
  });

  if (replayBtn) {
    replayBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      triggerBounce();
    });
  }
}

/**
 * 2. Live Mockup Clock (Updates real time)
 */
function initMockupClock() {
  const screenTime = document.getElementById('screenTime');
  const bigHour = document.querySelector('.big-hour');
  const bigMin = document.querySelector('.big-min');

  function updateClock() {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');

    if (screenTime) screenTime.textContent = `${hours}:${minutes}`;
    if (bigHour) bigHour.textContent = hours;
    if (bigMin) bigMin.textContent = minutes;
  }

  updateClock();
  setInterval(updateClock, 10000);
}

/**
 * 3. Showcase Tabs Switcher
 */
function initShowcaseTabs() {
  const tabs = document.querySelectorAll('.showcase-tab');
  const panes = document.querySelectorAll('.tab-pane');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const targetId = tab.dataset.tab;

      tabs.forEach(t => t.classList.remove('active'));
      panes.forEach(p => p.classList.remove('active'));

      tab.classList.add('active');
      const targetPane = document.getElementById(`pane-${targetId}`);
      if (targetPane) {
        targetPane.classList.add('active');
      }
    });
  });
}

/**
 * 4. Download Modal & Mirror Actions
 */
function initDownloadModal() {
  const modal = document.getElementById('downloadModal');
  const closeModalBtn = document.getElementById('closeModalBtn');
  const mainBtn = document.getElementById('mainDownloadBtn');
  const cardBtn = document.getElementById('cardDownloadBtn');
  const openMirrorsBtn = document.getElementById('openMirrorsBtn');

  function openModal() {
    if (modal) modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    if (modal) modal.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (mainBtn) mainBtn.addEventListener('click', openModal);
  if (cardBtn) cardBtn.addEventListener('click', openModal);
  if (openMirrorsBtn) openMirrorsBtn.addEventListener('click', openModal);
  if (closeModalBtn) closeModalBtn.addEventListener('click', closeModal);

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }

  // Escape key closes modal
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && modal.classList.contains('active')) {
      closeModal();
    }
  });
}

/**
 * Trigger Dummy Download with realistic feedback
 */
window.triggerDummyDownload = function(mirrorName) {
  const modal = document.getElementById('downloadModal');
  if (modal) modal.classList.remove('active');
  document.body.style.overflow = '';

  showToast(`🔗 Connecting to ${mirrorName}...`);

  setTimeout(() => {
    showToast(`⚡ Download starting: ColorOS_16.1_OnePlus13_a70q.zip (3.24 GB)`);

    // Create a dummy download file prompt (text readme / release notes blob)
    try {
      const dummyContent = `ColorOS 16.1 for Samsung Galaxy A70 (a70q)
Based on OnePlus 13 Port
Build: v16.1.0-alpha (2026.11)
MD5 / SHA-256: e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855

Thank you for downloading from ${mirrorName}!
Flashing Guide:
1. Boot into TWRP / OrangeFox
2. Wipe Dalvik, System, Vendor, Data
3. Flash the ROM zip
4. Reboot & Enjoy ColorOS 16.1!`;

      const blob = new Blob([dummyContent], { type: 'text/plain' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `ColorOS_16.1_GalaxyA70_Release_Notes.txt`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (err) {
      console.log('Dummy download notice', err);
    }
  }, 1200);
};

/**
 * 5. Checksum Copy to Clipboard
 */
function initChecksumCopy() {
  const copyBtn = document.getElementById('copyChecksumBtn');
  const codeEl = document.getElementById('checksumCode');
  const copyText = document.getElementById('copyText');

  if (!copyBtn || !codeEl) return;

  copyBtn.addEventListener('click', async () => {
    const textToCopy = codeEl.textContent.trim();
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(textToCopy);
      } else {
        // Fallback
        const textarea = document.createElement('textarea');
        textarea.value = textToCopy;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }

      if (copyText) copyText.textContent = 'Copied!';
      showToast('📋 SHA-256 checksum copied to clipboard!');

      setTimeout(() => {
        if (copyText) copyText.textContent = 'Copy';
      }, 2500);
    } catch (err) {
      showToast('⚠️ Could not copy checksum automatically');
    }
  });
}

/**
 * 6. FAQ Accordion Toggle
 */
function initFaqAccordion() {
  const items = document.querySelectorAll('.faq-item');

  items.forEach(item => {
    const btn = item.querySelector('.faq-question');
    if (!btn) return;

    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      // Close all others
      items.forEach(i => i.classList.remove('open'));

      // If it wasn't open, open it
      if (!isOpen) {
        item.classList.add('open');
      }
    });
  });
}

/**
 * 7. Subtle 3D Mockup Parallax on Mouse Move
 */
function initMockupParallax() {
  const stage = document.querySelector('.phone-stage');
  const mockup = document.getElementById('phoneMockup');

  if (!stage || !mockup || window.innerWidth < 1024) return;

  stage.addEventListener('mousemove', (e) => {
    const rect = stage.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    const rotX = -(y / rect.height) * 16;
    const rotY = (x / rect.width) * 16;

    mockup.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg) scale(1.02)`;
  });

  stage.addEventListener('mouseleave', () => {
    mockup.style.transform = '';
  });
}

/**
 * 8. Interactive Aqua Capsule (Dynamic Island)
 */
function initAquaCapsule() {
  const capsule = document.getElementById('aquaCapsule');
  if (!capsule) return;

  const messages = [
    'ColorOS 16.1 • Live',
    'Now Playing: OnePlus Symphony',
    'Trinity Engine: 60 FPS Locked',
    'SuperVOOC 25W Fast Charge'
  ];
  let msgIdx = 0;

  capsule.addEventListener('click', () => {
    msgIdx = (msgIdx + 1) % messages.length;
    const textEl = capsule.querySelector('.capsule-text');
    if (textEl) {
      textEl.style.opacity = '0';
      setTimeout(() => {
        textEl.textContent = messages[msgIdx];
        textEl.style.opacity = '1';
      }, 150);
    }
    showToast(`🌊 Aqua Dynamics: ${messages[msgIdx]}`);
  });
}

/**
 * Helper: Toast Notification
 */
function showToast(message) {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#00f2fe" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 14 14"/></svg>
    <span>${message}</span>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('toast-fadeout');
    setTimeout(() => {
      if (toast.parentNode) {
        toast.parentNode.removeChild(toast);
      }
    }, 300);
  }, 3200);
}
