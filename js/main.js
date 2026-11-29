/**
 * ColorOS For The Galaxy A70 (OnePlus 13 Port)
 * Main Interactive Script | Material 3 & LineageOS-Inspired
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
 * 1. Dark / Light Theme Toggle
 * Persists preference in localStorage and respects OS color scheme.
 */
function initThemeToggle() {
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  const savedTheme = localStorage.getItem('a70-theme');

  if (savedTheme) {
    document.documentElement.setAttribute('data-theme', savedTheme);
  } else {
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
 * 2. Bouncy A70 Phone Entrance & Re-bounce
 * Pops up from the bottom on open. Zero snackbars/notifications when bouncing.
 */
function initBouncyPhone() {
  const phoneWrapper = document.getElementById('phoneWrapper');
  const phoneImg = document.getElementById('bouncyPhoneImg');
  const replayBtn = document.getElementById('replayBounceBtn');

  if (!phoneWrapper) return;

  let isAlt = false;

  function runBounce() {
    phoneWrapper.style.transform = '';
    phoneWrapper.classList.remove('animate-bounce', 'animate-bounce-alt');
    void phoneWrapper.offsetWidth;

    if (isAlt) {
      phoneWrapper.classList.add('animate-bounce');
    } else {
      phoneWrapper.classList.add('animate-bounce-alt');
    }
    isAlt = !isAlt;
  }

  if (phoneImg) {
    if (phoneImg.complete) {
      setTimeout(runBounce, 100);
    } else {
      phoneImg.addEventListener('load', () => {
        setTimeout(runBounce, 100);
      });
    }
  } else {
    runBounce();
  }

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

        showToast(`Copied: ${rawCommand}`);

        setTimeout(() => {
          btn.classList.remove('copied');
          if (textSpan) textSpan.textContent = originalText;
        }, 2000);
      }
    });
  });
}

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
 * 4. Material 3 Dialog (Download Mirrors)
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
 * Trigger Dummy Download for A705FN-ColorOS.zip
 */
window.triggerDummyDownload = function(mirrorName) {
  const modal = document.getElementById('downloadModal');
  if (modal) modal.classList.remove('active');
  document.body.style.overflow = '';

  showToast(`Connecting to ${mirrorName}...`);

  setTimeout(() => {
    showToast(`Downloading A705FN-ColorOS.zip (3.24 GB)`);

    try {
      const dummyContent = `ColorOS 16.1 for Samsung Galaxy A70 (a70q)
Package: A705FN-ColorOS.zip
Base: OnePlus 13 Port
Telegram: https://t.me/a70chad
SHA-256: e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855

FLASHING INSTRUCTIONS (Requires Python 3 on PC):
1. Download A705FN-ColorOS.zip
2. Extract the zip inside your PC
3. Open Tools inside the folder
4. Click on path in explorer and type "cmd"
5. Run this command to flash system:
   python flash_system.py system.img fastboot.exe work
6. Run this command to flash vendor:
   fastboot flash vendor vendor.img
7. Flash BrBL Kernel with adb sideload:
   adb sideload BrBL-Kernel.zip
8. Enter Recovery: Tap Factory Reset, then Format data, and click Format data
9. Reboot and enjoy ColorOS!
`;

      const blob = new Blob([dummyContent], { type: 'text/plain' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `A705FN-ColorOS-Readme.txt`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (err) {
      console.log('Dummy download notice', err);
    }
  }, 900);
};

/**
 * 5. Checksum Copy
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
      showToast('SHA-256 checksum copied');

      setTimeout(() => {
        if (copyText) copyText.textContent = 'Copy';
      }, 2000);
    }
  });
}

/**
 * 6. Material 3 FAQ Accordion
 */
function initFaqAccordion() {
  const items = document.querySelectorAll('.m3-faq-item');

  items.forEach(item => {
    const btn = item.querySelector('.m3-faq-trigger');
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
 * Material 3 Snackbar Helper (Only used for downloads & copied commands)
 */
function showToast(message) {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;

  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('toast-fadeout');
    setTimeout(() => {
      if (toast.parentNode) {
        toast.parentNode.removeChild(toast);
      }
    }, 220);
  }, 2800);
}
