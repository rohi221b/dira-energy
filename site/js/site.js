const page = document.body.dataset.page || '';
const isNestedPage = window.location.pathname !== '/' && !window.location.pathname.endsWith('/index.html');
const root = isNestedPage ? '../' : '';
const links = [['home', 'Home', ''], ['about', 'About Us', 'about/'], ['business', 'Our Business', 'business/'], ['urban-waste', 'Urban Waste', 'urban-waste/'], ['projects', 'Projects', 'projects/'], ['partners', 'Partners', 'partners/'], ['insights', 'Insights', 'insights/'], ['careers', 'Careers', 'careers/'], ['contact', 'Contact', 'contact/']];
const link = ([id, label, path]) => `<a${page === id ? ' aria-current="page"' : ''} href="${root}${path}">${label}</a>`;
const header = document.querySelector('[data-site-header]');
if (header) { header.className = 'site-header'; header.innerHTML = `<a class="brand" href="${root}" aria-label="DIRA Energy home"><span class="brand-mark">◢</span><span><b>DIRA</b> ENERGY<small>CLEAN ENERGY | SUSTAINABLE TOMORROW</small></span></a><button class="menu-toggle" aria-expanded="false" aria-controls="main-nav">Menu</button><nav id="main-nav" class="main-nav" aria-label="Primary navigation">${links.map(link).join('')}</nav><a class="button button-small" href="${root}contact/">Get In Touch <span>→</span></a>`; }
const footer = document.querySelector('[data-site-footer]');
if (footer) { footer.innerHTML = `<div class="wrap footer-grid"><a class="brand footer-brand" href="${root}"><span class="brand-mark">◢</span><span><b>DIRA</b> ENERGY<small>CLEAN ENERGY | SUSTAINABLE TOMORROW</small></span></a><div><h4>Quick Links</h4><a href="${root}about/">About Us</a><a href="${root}business/">Our Business</a><a href="${root}projects/">Projects</a><a href="${root}contact/">Contact</a></div><div><h4>Business Verticals</h4><a href="${root}business/">CBG &amp; Renewable Gas</a><a href="${root}business/">EPC</a><a href="${root}business/">O&amp;M</a></div><div><h4>Contact Us</h4><p>Miraj, Maharashtra, India</p><a href="mailto:official.diraenergypvttd@gmail.com">Email DIRA</a></div></div><div class="wrap legal">© 2026 DIRA Energy Private Limited. All rights reserved.</div>`; }
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
toggle?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
});
document.querySelectorAll('.main-nav a').forEach((link) => link.addEventListener('click', () => nav.classList.remove('open')));

const homeRouteLinks = {
  '#about': 'about/',
  '#business': 'business/',
  '#urban': 'urban-waste/',
  '#careers': 'careers/',
  '#insights': 'insights/',
  '#contact': 'contact/',
};
document.querySelectorAll('a[href]').forEach((anchor) => {
  const destination = homeRouteLinks[anchor.getAttribute('href')];
  if (destination) anchor.setAttribute('href', `${root}${destination}`);
});
