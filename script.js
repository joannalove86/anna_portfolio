/* ── Nav 스크롤 ── */
const nav = document.getElementById('mainNav');
const navLinks = document.querySelectorAll('.nav-links a');
const sections = document.querySelectorAll('section');

window.addEventListener('scroll', function () {
  nav.classList.toggle('scrolled', window.scrollY > 20);

  /* active 링크 */
  let cur = '';
  sections.forEach(function (s) {
    if (window.scrollY >= s.offsetTop - 100) cur = s.id;
  });
  navLinks.forEach(function (a) {
    a.classList.toggle('active', a.getAttribute('href') === '#' + cur);
  });
});

/* ── 햄버거 ── */
var hamburger = document.getElementById('hamburger');
var mobileMenu = document.getElementById('mobileMenu');
hamburger.addEventListener('click', function () {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
});
function closeMobile() {
  hamburger.classList.remove('open');
  mobileMenu.classList.remove('open');
}

/* ── Reveal 스크롤 ── */
var reveals = document.querySelectorAll('.reveal');
function checkReveal() {
  reveals.forEach(function (el) {
    var top = el.getBoundingClientRect().top;
    if (top < window.innerHeight - 60) el.classList.add('visible');
  });
}
window.addEventListener('scroll', checkReveal);
checkReveal();

/* ── 스킬 바 ── */
var skillBars = document.querySelectorAll('.skill-bar-item');
var barFired = false;
function fillBars() {
  if (barFired) return;
  skillBars.forEach(function (item) {
    var rect = item.getBoundingClientRect();
    if (rect.top < window.innerHeight - 40) {
      var pct = item.getAttribute('data-pct');
      item.querySelector('.skill-bar-fill').style.width = pct + '%';
      barFired = true;
    }
  });
}
window.addEventListener('scroll', fillBars);
fillBars();

/* ── 포트폴리오 탭 ── */
var tabBtns = document.querySelectorAll('.tab-btn');
var tabPanels = document.querySelectorAll('.tab-panel');
tabBtns.forEach(function (btn) {
  btn.addEventListener('click', function () {
    tabBtns.forEach(function (b) { b.classList.remove('active'); });
    tabPanels.forEach(function (p) { p.classList.remove('active'); });
    btn.classList.add('active');
    document.getElementById('tab-' + btn.getAttribute('data-tab')).classList.add('active');
    /* 탭 전환 시 reveal 재실행 */
    checkReveal();
  });
});

/* ── 이메일 폼 ── */
document.getElementById('formSubmit').addEventListener('click', function () {
  var name    = document.getElementById('fname').value.trim();
  var email   = document.getElementById('femail').value.trim();
  var subject = document.getElementById('fsubject').value.trim();
  var msg     = document.getElementById('fmsg').value.trim();

  if (!name || !email || !subject || !msg) {
    alert('필수 항목(*)을 모두 입력해 주세요.');
    return;
  }
  var emailReg = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailReg.test(email)) {
    alert('올바른 이메일 주소를 입력해 주세요.');
    return;
  }

  /* 실제 서버 전송 대신 성공 UI 표시 */
  document.getElementById('formSubmit').textContent = '전송 중...';
  setTimeout(function () {
    document.getElementById('formWrap').style.display = 'none';
    document.getElementById('formSuccess').classList.add('show');
  }, 900);
});