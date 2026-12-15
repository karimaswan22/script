(() => {
  // غيّر هذا المحدد (Selector) إلى العنصر الذي تراقب ظهوره
  const TARGET_SELECTOR = '#face-scan-container'; // مثال: '.camera-modal' أو '[data-face-scan]'

  const OVERLAY_ID = 'custom-glass-overlay';
  const STYLE_ID = 'custom-glass-style';

  // 1. تنظيف أي عناصر سابقة في حال تم تشغيل الكود أكثر من مرة
  document.getElementById(OVERLAY_ID)?.remove();
  document.getElementById(STYLE_ID)?.remove();
  if (window.__faceScanTrackerObserver) {
    window.__faceScanTrackerObserver.disconnect();
    window.__faceScanTrackerObserver = null;
  }

  // 2. إضافة حركات بسيطة وسلسة بألوان دافئة ومريحة
  const style = document.createElement('style');
  style.id = STYLE_ID;
  style.textContent = `
    @keyframes warmFadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }
    @keyframes warmBoxEnter {
      from { opacity: 0; transform: translateY(10px) scale(0.985); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }
    @keyframes warmSpin {
      to { transform: rotate(360deg); }
    }
    @keyframes warmGlowShift {
      0%, 100% {
        box-shadow: 0 18px 45px rgba(249, 115, 22, 0.22), 0 0 0 1px rgba(251, 146, 60, 0.25);
      }
      50% {
        box-shadow: 0 18px 50px rgba(244, 63, 94, 0.25), 0 0 0 1px rgba(253, 186, 116, 0.35);
      }
    }
  `;
  document.documentElement.appendChild(style);

  // 3. إنشاء الخلفية الضبابية الكثيفة
  const overlay = document.createElement('div');
  overlay.id = OVERLAY_ID;
  Object.assign(overlay.style, {
    position: 'fixed',
    inset: '0',
    backgroundColor: 'rgba(28, 15, 12, 0.78)',
    backdropFilter: 'blur(22px) saturate(130%)',
    WebkitBackdropFilter: 'blur(22px) saturate(130%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: '2147483647',
    padding: '24px',
    animation: 'warmFadeIn 0.35s ease-out forwards'
  });

  // 4. إنشاء البطاقة الصندوقية الدافئة
  const card = document.createElement('div');
  card.setAttribute('dir', 'rtl');
  Object.assign(card.style, {
    background: 'linear-gradient(145deg, rgba(67, 28, 19, 0.92), rgba(45, 20, 18, 0.94))',
    border: '1px solid rgba(251, 146, 60, 0.28)',
    borderRadius: '6px', // شكل صندوقي واضح
    padding: '30px 36px',
    maxWidth: '360px',
    width: '100%',
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '18px',
    animation: 'warmBoxEnter 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards, warmGlowShift 3.2s ease-in-out infinite'
  });

  // 5. دائرة تحميل بألوان دافئة ناعمة
  const spinner = document.createElement('div');
  Object.assign(spinner.style, {
    width: '38px',
    height: '38px',
    borderRadius: '50%',
    border: '3px solid rgba(253, 186, 116, 0.2)',
    borderTopColor: '#fb923c',
    borderRightColor: '#fb7185',
    animation: 'warmSpin 0.85s linear infinite'
  });

  // 6. النص المطلوب
  const message = document.createElement('div');
  message.textContent = 'استعد لمسح الوجه';
  Object.assign(message.style, {
    color: '#fff7ed',
    fontFamily: 'system-ui, -apple-system, "Segoe UI", Tahoma, Arial, sans-serif',
    fontSize: '19px',
    fontWeight: '600',
    letterSpacing: '0.2px',
    lineHeight: '1.5'
  });

  // 7. تجميع العناصر وإضافتها للصفحة
  card.appendChild(spinner);
  card.appendChild(message);
  overlay.appendChild(card);
  document.documentElement.appendChild(overlay);

  // 8. مراقبة ظهور العنصر المستهدف، والإبقاء على الشاشة كما هي عند ظهوره
  const isElementVisible = (el) => {
    if (!el || !el.isConnected) return false;
    const rect = el.getBoundingClientRect();
    const cs = window.getComputedStyle(el);
    return (
      cs.display !== 'none' &&
      cs.visibility !== 'hidden' &&
      parseFloat(cs.opacity) > 0 &&
      rect.width > 0 &&
      rect.height > 0
    );
  };

  const checkTargetAppeared = () => {
    const target = document.querySelector(TARGET_SELECTOR);
    if (isElementVisible(target)) {
      // العنصر ظهر: نوقف المراقبة ونبقي الـ overlay كما هو حتى تقرر الخطوة التالية
      observer.disconnect();
      window.__faceScanTrackerObserver = null;
      window.__faceScanElementDetected = true;
      return true;
    }
    return false;
  };

  if (checkTargetAppeared()) return;

  const observer = new MutationObserver(() => {
    checkTargetAppeared();
  });

  window.__faceScanTrackerObserver = observer;
  observer.observe(document.documentElement, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ['style', 'class', 'hidden']
  });
})();
