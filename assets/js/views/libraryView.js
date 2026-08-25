export function renderSidebar(links, activeId = 'consulta') {
  const nav = document.getElementById('sidebarNav');

  nav.innerHTML = links
    .map(
      (link) => `
        <a class="nav-link ${link.id === activeId ? 'active' : ''}" href="#${link.id}">
          ${link.label}
        </a>
      `
    )
    .join('');
}

export function renderSections(sections) {
  const main = document.getElementById('content');

  main.innerHTML = sections
    .map(
      (section) => `
        <section class="card ${section.id === 'avancado' || section.id === 'ordem' || section.id === 'ordem-sql' || section.id === 'resumo' ? 'full' : ''}" id="${section.id}">
          <h2>${section.title}</h2>
          ${section.items
            .map(
              (item) => `
                <div class="item">
                  <h3>${item.title}</h3>
                  <p>${item.description}</p>
                  <pre class="code-block"><button class="copy-btn" type="button">Copiar</button>${escapeHtml(item.code)}</pre>
                </div>
              `
            )
            .join('')}
        </section>
      `
    )
    .join('');

  bindCopyButtons();
}

export function showEmptyState(show) {
  const emptyState = document.getElementById('emptyState');
  emptyState.hidden = !show;
}

export function updateSearchResults(filteredSections) {
  const main = document.getElementById('content');
  const visibleSections = filteredSections.filter((section) => section.items.length > 0);

  if (!visibleSections.length) {
    showEmptyState(true);
    main.innerHTML = '';
    return;
  }

  showEmptyState(false);
  renderSections(visibleSections);
}

function escapeHtml(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function bindCopyButtons() {
  document.querySelectorAll('.copy-btn').forEach((button) => {
    button.addEventListener('click', async () => {
      const block = button.closest('.code-block');
      const text = block.textContent.replace('Copiar', '').trim();

      try {
        await navigator.clipboard.writeText(text);
        const original = button.textContent;
        button.textContent = '✓ Copiado';
        setTimeout(() => {
          button.textContent = original;
        }, 1000);
      } catch (error) {
        button.textContent = 'Erro';
        setTimeout(() => {
          button.textContent = 'Copiar';
        }, 1000);
      }
    });
  });
}
