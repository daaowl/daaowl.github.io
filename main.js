// Click a photo to see it larger; click again or press Esc to close.
var viewer = document.querySelector('.viewer');
var viewerImg = viewer.querySelector('img');

document.addEventListener('click', function (e) {
  var img = e.target.closest('.bench-strip img, .p-lead img, .g-row img');
  if (!img) return;
  viewerImg.src = img.src;
  viewerImg.alt = img.alt;
  viewer.showModal();
});

viewer.addEventListener('click', function () {
  viewer.close();
});
