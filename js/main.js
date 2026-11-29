/**
 * ColorOS For The Galaxy A70 (OnePlus 13 Port)
 * Main Interactive Script | GitHub Pages Ready
 */

document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initBouncyPhone();
  initCommandCopyButtons();
  initDownloadModal();
  initChecksumCopy();
  initFaqAccordion();
});

/**
 * 1. Theme Toggle Feature (Dark Mode & Light Mode)
 * Persists user preference in localStorage and respects system theme.
 */
function initThemeToggle() {
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  const savedTheme = localStorage.getItem('a70-theme');

  // Apply saved theme or default to dark
  if (savedTheme) {
    document.documentElement.setAttribute('data-theme', savedTheme);
  } else {
    // Check system preference
    const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
    document.documentElement.setAttribute('data-theme', prefersLight ? 'light' : 'dark');
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('a70-theme', newTheme);
    });
  }
}

/**
 * 2. Guaranteed Bouncy A70 Phone Animation
 * Pops up from bottom on open. No toast notification when pressed.
 */
function initBouncyPhone() {
  const phoneWrapper = document.getElementById('phoneWrapper');
  const phoneImg = document.getElementById('bouncyPhoneImg');
  const replayBtn = document.getElementById('replayBounceBtn');

  if (!phoneWrapper) return;

  let isAlt = false;

  function runBounce() {
    // Clear any inline styles that could conflict with CSS keyframes
    phoneWrapper.style.transform = '';
    phoneWrapper.classList.remove('animate-bounce', 'animate-bounce-alt');

    // Force DOM reflow to guarantee CSS animation restarts cleanly
    void phoneWrapper.offsetWidth;

    // Toggle between keyframes to ensure re-trigger works reliably every time
    if (isAlt) {
      phoneWrapper.classList.add('animate-bounce');
    } else {
      phoneWrapper.classList.add('animate-bounce-alt');
    }
    isAlt = !isAlt;
  }

  // Ensure initial bounce runs only when image has loaded to avoid playing invisibly
  if (phoneImg) {
    if (phoneImg.complete) {
      // Small timeout to allow browser layout paint
      setTimeout(runBounce, 120);
    } else {
      phoneImg.addEventListener('load', () => {
        setTimeout(runBounce, 120);
      });
    }
  } else {
    runBounce();
  }

  // Click on wrapper bounces image (NO toast notification)
  phoneWrapper.addEventListener('click', () => {
    runBounce();
  });

  if (replayBtn) {
    replayBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      runBounce();
    });
  }
}

/**
 * 3. Flashing Commands Raw Text Copy Buttons
 * Copies exact raw command to clipboard and provides instant visual feedback
 */
function initCommandCopyButtons() {
  const copyButtons = document.querySelectorAll('.cmd-copy-btn');

  copyButtons.forEach(btn => {
    btn.addEventListener('click', async (e) => {
      e.preventDefault();
      e.stopPropagation();

      const rawCommand = btn.dataset.copy;
      if (!rawCommand) return;

      const success = await copyToClipboard(rawCommand);
      if (success) {
        const textSpan = btn.querySelector('span');
        const originalText = textSpan ? textSpan.textContent : 'Copy';

        btn.classList.add('copied');
        if (textSpan) textSpan.textContent = 'Copied!';

        showToast(`📋 Copied command: ${rawCommand}`);

        setTimeout(() => {
          btn.classList.remove('copied');
          if (textSpan) textSpan.textContent = originalText;
        }, 2200);
      }
    });
  });
}

/**
 * Clipboard Copy Helper
 */
async function copyToClipboard(text) {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    } else {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      const successful = document.execCommand('copy');
      document.body.removeChild(textarea);
      return successful;
    }
  } catch (err) {
    console.error('Clipboard copy failed:', err);
    return false;
  }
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

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && modal.classList.contains('active')) {
      closeModal();
    }
  });
}

/**
 * Trigger Dummy Download with realistic feedback for A705FN-ColorOS.zip
 */
window.triggerDummyDownload = function(mirrorName) {
  const modal = document.getElementById('downloadModal');
  if (modal) modal.classList.remove('active');
  document.body.style.overflow = '';

  showToast(`🔗 Connecting to ${mirrorName}...`);

  setTimeout(() => {
    showToast(`⚡ Download started: A705FN-ColorOS.zip (3.24 GB)`);

    // Create a dummy download file prompt (release notes & quick flash instructions)
    try {
      const dummyContent = `=====================================================
ColorOS 16.1 for Samsung Galaxy A70 (a70q)
Package: A705FN-ColorOS.zip
Based on OnePlus 13 Port
Build: v16.1.0-alpha
Telegram Support: https://t.me/a70chad
MD5 / SHA-256: e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855
=====================================================

FLASHING INSTRUCTIONS:
1. Extract A705FN-ColorOS.zip on your PC
2. Open the "Tools" folder
3. Open CMD in that folder
4. Flash system:
   python flash_system.py system.img fastboot.exe work
5. Flash vendor:
   fastboot flash vendor vendor.img
6. In Recovery, flash BrBL Kernel with adb sideload:
   adb sideload BrBL-Kernel.zip
7. Enter Recovery and Format Data
8. Reboot System and enjoy ColorOS!
=====================================================`;

      const blob = new Blob([dummyContent], { type: 'text/plain' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `A705FN-ColorOS-Flashing-Readme.txt`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (err) {
      console.log('Dummy download notice', err);
    }
  }, 1100);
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
    const success = await copyToClipboard(textToCopy);
    if (success) {
      if (copyText) copyText.textContent = 'Copied!';
      showToast('📋 SHA-256 checksum copied to clipboard!');

      setTimeout(() => {
        if (copyText) copyText.textContent = 'Copy';
      }, 2500);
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

      items.forEach(i => i.classList.remove('open'));

      if (!isOpen) {
        item.classList.add('open');
      }
    });
  });
}

/**
 * Helper: Toast Notification (Only used for downloads and copied commands)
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
