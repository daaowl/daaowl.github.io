document.getElementById('y').textContent = new Date().getFullYear();

document.querySelectorAll('[data-open]').forEach(btn => {
  btn.addEventListener('click', () => {
    const d = document.getElementById('d-' + btn.dataset.open);
    d.showModal();
    d.querySelector('.dlg').scrollTop = 0;
  });
});

document.querySelectorAll('dialog:not(.lightbox)').forEach(d => {
  d.querySelector('.close').addEventListener('click', () => d.close());
  d.addEventListener('click', e => { if (e.target === d) d.close(); });
});

const lb = document.querySelector('.lightbox');
const lbImg = lb.querySelector('img');
document.addEventListener('click', e => {
  const img = e.target.closest('.gal img, .strip img, .zoom img');
  if (!img) return;
  lbImg.src = img.src;
  lbImg.alt = img.alt;
  lb.showModal();
});
lb.addEventListener('click', () => lb.close());
