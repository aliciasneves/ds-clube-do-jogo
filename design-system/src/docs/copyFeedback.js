/**
 * Avisa quando o código de um exemplo é copiado.
 * O Storybook só troca o texto do botão para “Copied”, que fica invisível
 * porque o botão mostra apenas o ícone. Aqui marcamos o botão por 1,6s
 * (o CSS mostra o tooltip e troca o ícone) e anunciamos para leitor de tela.
 */
const DURATION = 1600;

function liveRegion() {
  let el = document.getElementById('cj-copy-status');
  if (!el) {
    el = document.createElement('div');
    el.id = 'cj-copy-status';
    el.setAttribute('role', 'status');
    el.className = 'cj-visually-hidden';
    document.body.appendChild(el);
  }
  return el;
}

if (typeof document !== 'undefined' && !window.__cjCopyFeedback) {
  window.__cjCopyFeedback = true;
  document.addEventListener('click', (event) => {
    const button = event.target instanceof Element ? event.target.closest('.sbdocs button') : null;
    if (!button || !/^cop(y|ied)$/i.test(button.textContent.trim())) return;
    const holder = button.parentElement;
    clearTimeout(holder.__cjCopyTimer);
    holder.dataset.copied = 'true';
    const status = liveRegion();
    status.textContent = '';
    setTimeout(() => { status.textContent = 'Código copiado'; }, 50);
    holder.__cjCopyTimer = setTimeout(() => {
      delete holder.dataset.copied;
      status.textContent = '';
    }, DURATION);
  });
}
