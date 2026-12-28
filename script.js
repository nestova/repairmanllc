// Tap a broken thing on the wall: it is put right and its label is crossed off.
(function () {
  var jobs = document.querySelectorAll('.job');
  var before = document.querySelector('[data-hint="before"]');
  var after = document.querySelector('[data-hint="after"]');

  jobs.forEach(function (job) {
    job.addEventListener('click', function () {
      job.setAttribute('aria-pressed', String(job.getAttribute('aria-pressed') !== 'true'));
      if (!before || !after) return;
      var allDone = Array.prototype.every.call(jobs, function (j) {
        return j.getAttribute('aria-pressed') === 'true';
      });
      before.hidden = allDone;
      after.hidden = !allDone;
    });
  });
})();

// Services page: whatever gets picked is copied into "Your list".
(function () {
  var form = document.querySelector('.rooms');
  var list = document.querySelector('[data-list]');
  if (!form || !list) return;
  var empty = document.querySelector('[data-list-empty]');
  var ready = document.querySelector('[data-list-ready]');

  function update() {
    var picked = form.querySelectorAll('input:checked');
    list.textContent = '';
    picked.forEach(function (input) {
      var item = document.createElement('li');
      item.textContent = input.nextElementSibling.textContent;
      list.appendChild(item);
    });
    list.hidden = picked.length === 0;
    empty.hidden = picked.length > 0;
    ready.hidden = picked.length === 0;
  }

  form.addEventListener('change', update);
  form.addEventListener('submit', function (e) { e.preventDefault(); });
  update();
})();
