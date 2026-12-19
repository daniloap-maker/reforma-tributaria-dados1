'use strict';
const search = document.querySelector('#busca');
const result = document.querySelector('#resultado-busca');
const targets = [...document.querySelectorAll('main section[id], main article[id]')].filter(el => el.id !== 'inicio');
const normalize = text => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
let timer;
search.addEventListener('input', () => {
  clearTimeout(timer);
  timer = setTimeout(() => {
    const q = normalize(search.value.trim());
    if (!q) { result.hidden = true; result.replaceChildren(); return; }
    const matches = targets.filter(el => normalize(el.textContent).includes(q)).slice(0, 12);
    result.replaceChildren();
    const title = document.createElement('strong');
    title.textContent = matches.length ? `${matches.length} seção(ões) encontrada(s) para “${search.value.trim()}”` : `Nenhum resultado para “${search.value.trim()}”`;
    result.append(title);
    matches.forEach(el => {
      const link = document.createElement('a'); link.href = `#${el.id}`;
      link.textContent = el.querySelector('h2,h3')?.textContent || el.id;
      link.addEventListener('click', () => { result.hidden = true; });
      result.append(link);
    });
    result.hidden = false;
    result.scrollIntoView({behavior:'smooth',block:'nearest'});
  }, 180);
});
