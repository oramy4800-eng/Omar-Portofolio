document.addEventListener('DOMContentLoaded',()=>{
  const navToggle = document.getElementById('navToggle');
const nav = document.getElementById('nav');

// فتح وإغلاق القائمة عند الضغط على الزر
navToggle.addEventListener('click', () => {
    nav.classList.toggle('open');
    // تغيير شكل الزر من ☰ إلى X
    navToggle.textContent = nav.classList.contains('open') ? '✕' : '☰';
});

// إغلاق القائمة تلقائياً عند الضغط على أي رابط (لتجربة مستخدم أفضل)
document.querySelectorAll('.nav a').forEach(link => {
    link.addEventListener('click', () => {
        nav.classList.remove('open');
        navToggle.textContent = '☰';
    });
});
  const modal = document.getElementById('modal');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalClose = document.getElementById('modalClose');

  document.querySelectorAll('.card .open').forEach(btn=>{
    btn.addEventListener('click',()=>{
      lastFocused = document.activeElement;
      modalTitle.textContent = btn.dataset.title;
      modalDesc.textContent = btn.dataset.desc;
      const modalImg = document.getElementById('modalImg');
      // prefer explicit data-img, otherwise use the card thumbnail
      let imgSrc = btn.dataset.img && btn.dataset.img.trim() ? btn.dataset.img.trim() : null;
      if(!imgSrc){
        const cardImg = btn.closest('.card')?.querySelector('img');
        imgSrc = cardImg ? cardImg.getAttribute('src') : '';
      }
      if(imgSrc){
        modalImg.src = imgSrc;
        modalImg.alt = btn.dataset.title || '';
        modalImg.style.display = '';
      } else {
        modalImg.src = '';
        modalImg.alt = '';
        modalImg.style.display = 'none';
      }
      modal.setAttribute('aria-hidden','false');
      document.body.style.overflow = 'hidden';
      // focus trap setup
      setupFocusTrap();
    });
  });

  modal.addEventListener('click',(e)=>{
    if(e.target === modal){
      modal.setAttribute('aria-hidden','true');
      document.body.style.overflow = '';
    }
  });

  // focus trap utilities
  let lastFocused = null;
  let onKeyDown = null;
  function setupFocusTrap(){
    const dialog = modal.querySelector('.modal-content');
    const focusableSelectors = 'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';
    const focusable = Array.from(dialog.querySelectorAll(focusableSelectors)).filter(el=>el.offsetParent!==null);
    const first = focusable[0] || dialog;
    const last = focusable[focusable.length-1] || dialog;
    // focus the dialog
    first.focus();

    onKeyDown = function(e){
      if(e.key === 'Escape'){
        closeModal();
        return;
      }
      if(e.key === 'Tab'){
        if(focusable.length === 0){
          e.preventDefault();
          return;
        }
        if(e.shiftKey){
          if(document.activeElement === first){
            e.preventDefault();
            last.focus();
          }
        } else {
          if(document.activeElement === last){
            e.preventDefault();
            first.focus();
          }
        }
      }
    };
    document.addEventListener('keydown', onKeyDown);
  }

  function closeModal(){
    modal.setAttribute('aria-hidden','true');
    document.body.style.overflow = '';
    const modalImg = document.getElementById('modalImg');
    modalImg.src = '';
    modalImg.alt = '';
    if(onKeyDown) document.removeEventListener('keydown', onKeyDown);
    onKeyDown = null;
    if(lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
    lastFocused = null;
  }

  modalClose.addEventListener('click',()=>{
    closeModal();
  });
  // البحث عن النموذج وحاوية الحالة
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

if (contactForm) {
  contactForm.addEventListener('submit', (ev) => {
    ev.preventDefault();

    // 1. جلب البيانات من الحقول
    const name = contactForm.name.value.trim();
    const email = contactForm.email.value.trim();
    const message = contactForm.message.value.trim();

    // 2. التحقق البسيط
    if (!name || !message) {
      formStatus.textContent = 'يرجى كتابة الاسم والرسالة على الأقل.';
      formStatus.style.color = '#e11d48';
      return;
    }

    // 3. إعداد رقم الواتساب (تأكد من كتابته بهذا الشكل بدون + أو أصفار دولية زائدة)
    const phoneNumber = "966571833907"; 

    // 4. صياغة نص الرسالة بشكل احترافي
    const fullMessage = `*رسالة جديدة من الموقع الشخصي*%0A%0A` +
                        `*الاسم:* ${name}%0A` +
                        `*الإيميل:* ${email}%0A` +
                        `*الرسالة:*%0A${message}`;

    // 5. فتح الرابط في نافذة جديدة
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${fullMessage}`;
    
    // إظهار رسالة نجاح للمستخدم
    formStatus.textContent = 'جارٍ تحويلك إلى واتساب...';
    formStatus.style.color = '#10b981';

    // تأخير بسيط قبل الفتح لإعطاء انطباع بالمعالجة
    setTimeout(() => {
      window.open(whatsappUrl, '_blank');
      contactForm.reset(); // مسح الفورم بعد الإرسال
      formStatus.textContent = '';
    }, 1000);
  });
}
// زر العودة للأعلى
const scrollBtn = document.getElementById('scrollTop');
window.onscroll = () => {
    scrollBtn.style.display = window.scrollY > 500 ? 'block' : 'none';
};
scrollBtn.onclick = () => window.scrollTo({top: 0, behavior: 'smooth'});
});

// Back to Top Button Functionality
const backToTopBtn = document.getElementById('backToTop');
if (backToTopBtn) {
    window.addEventListener('scroll', debounce(() => {
        if (window.pageYOffset > 300) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
        
        // Update Scroll Progress Bar
        const scrollTop = window.pageYOffset;
        const pageHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / pageHeight) * 100;
        const progressBar = document.getElementById('scrollProgress');
        if (progressBar) {
            progressBar.style.width = scrollPercent + '%';
        }
    }, 50));
    
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}