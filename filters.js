const filters = document.querySelector('#filters');
const cards = [...document.querySelectorAll('article')];

function selectCategory(category) {
  for (const button of filters.querySelectorAll('button')) {
    button.setAttribute('aria-pressed', String(button.dataset.filter === category));
  }
  for (const card of cards) {
    card.hidden = category !== 'all' && card.dataset.category !== category;
  }
  document.querySelector('#count').textContent = cards.filter(card => !card.hidden).length + ' projects shown';
}

filters.addEventListener('click', event => {
  if (event.target.matches('button')) selectCategory(event.target.dataset.filter);
});
filters.hidden = false;

function revealTarget() {
  const target = document.getElementById(location.hash.slice(1));
  if (!target) return;
  if (target.matches('details')) target.open = true;
  if (target.matches('article[hidden]')) selectCategory('all');
  target.scrollIntoView();
}
window.addEventListener('hashchange', revealTarget);
revealTarget();
// Following the same fragment again does not dispatch hashchange.
document.querySelector('.grid').addEventListener('click', event => {
  if (event.target.matches('a[href^="#"]') && event.target.hash === location.hash) revealTarget();
});
