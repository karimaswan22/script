(() => {
  // 1. تنظيف أي عناصر سابقة في حال تم تشغيل الكود أكثر من مرة
  document.getElementById('custom-glass-overlay')?.remove();
  document.getElementById('custom-glass-style')?.remove();

  // 2. إضافة حركات بسيطة وسلسة
  const style = document.createElement('style');
  style.id = 'custom-glass-style';
  style.textContent = `
    @keyframes smoothFadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }
    @keyframes smoothSlideUp {
      from { opacity: 0; transform: translateY(12px) scale(0.98); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }
    @keyframes smoothSpin {
      to { transform: rotate(360deg); }
    }
  `;
  document.documentElement.appendChild(style);

  // 3. إنشاء الخلفية الضبابية البسيطة
  const overlay = document.createElement('div');
  overlay.id = 'custom-glass-overlay';
  Object.assign(overlay.style, {
    position: 'fixed',
    inset: '0',
    backgroundColor: 'rgba(15, 23, 42, 0.55)',
    backdropFilter: 'blur(8px)',
    WebkitBackdropFilter: 'blur(8px)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: '2147483647',
    padding: '20px',
    animation: 'smoothFadeIn 0.35s ease-out forwards'
  });

  // 4. إنشاء البطاقة الزجاجية البسيطة
  const card = document.createElement('div');
  card.setAttribute('dir', 'rtl');
  Object.assign(card.style, {
    backgroundColor: 'rgba(30, 41, 59, 0.85)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    borderRadius: '16px',
    padding: '32px 36px',
    maxWidth: '380px',
    width: '100%',
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '18px',
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.25)',
    animation: 'smoothSlideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards'
  });

  // 5. إنشاء دائرة التحميل البسيطة
  const spinner = document.createElement('div');
  Object.assign(spinner.style, {
    width: '36px',
    height: '36px',
    borderRadius: '50%',
    border: '3px solid rgba(255, 255, 255, 0.15)',
    borderTopColor: '#38bdf8',
    animation: 'smoothSpin 0.8s linear infinite'
  });

  // 6. النص المصحح
  const message = document.createElement('div');
  message.textContent = 'يرجى الانتظار، سيظهر مسح الوجه قريباً';
  Object.assign(message.style, {
    color: '#f8fafc',
    fontFamily: 'system-ui, -apple-system, "Segoe UI", Tahoma, Arial, sans-serif',
    fontSize: '18px',
    fontWeight: '500',
    lineHeight: '1.5'
  });

  // 7. تجميع العناصر وإضافتها للصفحة
  card.appendChild(spinner);
  card.appendChild(message);
  overlay.appendChild(card);
  document.documentElement.appendChild(overlay);
})();
