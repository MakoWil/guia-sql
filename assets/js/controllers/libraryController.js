import { sqlLibrary, sidebarLinks } from '../models/sqlLibrary.js';
import { renderSections, renderSidebar, updateSearchResults } from '../views/libraryView.js';

export function initLibraryController() {
  renderSidebar(sidebarLinks, 'consulta');
  renderSections(sqlLibrary);

  const input = document.getElementById('search');
  const clearBtn = document.getElementById('clearBtn');
  const printBtn = document.getElementById('printBtn');

  input.addEventListener('input', () => {
    const query = input.value.trim().toLowerCase();

    if (!query) {
      renderSidebar(sidebarLinks, 'consulta');
      renderSections(sqlLibrary);
      return;
    }

    const filtered = sqlLibrary
      .map((section) => ({
        ...section,
        items: section.items.filter((item) => {
          const haystack = [
            section.title,
            item.title,
            item.description,
            item.code
          ]
            .join(' ')
            .toLowerCase();

          return haystack.includes(query);
        })
      }))
      .filter((section) => section.items.length > 0);

    renderSidebar(
      sidebarLinks.filter((link) => filtered.some((section) => section.id === link.id)),
      filtered[0]?.id ?? 'consulta'
    );

    updateSearchResults(filtered);
  });

  clearBtn.addEventListener('click', () => {
    input.value = '';
    renderSidebar(sidebarLinks, 'consulta');
    renderSections(sqlLibrary);
    input.focus();
  });

  printBtn.addEventListener('click', () => {
    window.print();
  });
}
