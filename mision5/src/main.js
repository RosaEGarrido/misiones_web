const STORAGE_KEY = 'estante-books-v1';

// Datos iniciales de ejemplo si la biblioteca está vacía
const DEFAULT_BOOKS = [
  {
    id: '1',
    title: 'La sombra del viento',
    author: 'Carlos Ruiz Zafón',
    status: 'read',
    rating: 5,
    notes: 'El Cementerio de los Libros Olvidados es uno de los mejores escenarios literarios que he leído.'
  },
  {
    id: '2',
    title: 'El infinito en un junco',
    author: 'Irene Vallejo',
    status: 'read',
    rating: 5,
    notes: 'Un ensayo apasionante sobre la historia del libro y quienes los salvaron.'
  },
  {
    id: '3',
    title: 'Klara y el Sol',
    author: 'Kazuo Ishiguro',
    status: 'wishlist',
    rating: 0,
    notes: 'Pendiente para el club de lectura del próximo mes.'
  },
  {
    id: '4',
    title: 'Ficciones',
    author: 'Jorge Luis Borges',
    status: 'read',
    rating: 4,
    notes: 'Relatos densos y brillantes; requiere lectura pausada.'
  },
  {
    id: '5',
    title: 'Proyecto Hail Mary',
    author: 'Andy Weir',
    status: 'wishlist',
    rating: 0,
    notes: 'Recomendado por su ritmo y humor científico.'
  }
];

function loadBooks() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || DEFAULT_BOOKS;
  } catch {
    return DEFAULT_BOOKS;
  }
}

let books = loadBooks();
let currentFilter = 'all';

// Referencias al DOM
const booksGrid = document.getElementById('books-grid');
const shelfStats = document.getElementById('shelf-stats');
const filterButtons = document.querySelectorAll('.filter-btn');
const modal = document.getElementById('book-modal');
const bookForm = document.getElementById('book-form');
const themeToggle = document.getElementById('theme-toggle');
const menuToggle = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');

// Guardar en localStorage
function saveBooks() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
  } catch {}
}

// Renderizar estrellas interactivas
function renderStars(book) {
  let starsHtml = '';
  for (let i = 1; i <= 5; i++) {
    const active = i <= book.rating;
    starsHtml += `
      <button type="button" data-action="rate" data-id="${book.id}" data-rating="${i}"
        aria-label="Puntuar con ${i} estrellas"
        class="p-1 text-base transition-transform hover:scale-125 cursor-pointer ${
          active ? 'text-star' : 'text-muted'
        }">
        ${active ? '★' : '☆'}
      </button>
    `;
  }
  return starsHtml;
}

// Renderizar tarjetas de libros
function renderBooks() {
  const filtered = books.filter((book) => {
    if (currentFilter === 'all') return true;
    return book.status === currentFilter;
  });

  const readCount = books.filter((b) => b.status === 'read').length;
  const wishCount = books.filter((b) => b.status === 'wishlist').length;
  shelfStats.textContent = `${books.length} libros en total · ${readCount} leídos · ${wishCount} por leer`;

  if (filtered.length === 0) {
    booksGrid.innerHTML = `
      <div class="col-span-full p-10 text-center rounded-2xl border border-dashed border-line-strong">
        <p class="font-serif text-xl">No hay libros en esta categoría todavía.</p>
        <p class="text-sm text-muted mt-1">Pulsa «+ Añadir libro» para registrar uno nuevo.</p>
      </div>
    `;
    return;
  }

  booksGrid.innerHTML = filtered
    .map((book) => {
      const isRead = book.status === 'read';
      const badgeClasses = isRead
        ? 'bg-positive/15 text-positive'
        : 'bg-accent/10 text-accent-text';

      return `
        <article class="flex flex-col justify-between p-6 rounded-2xl bg-surface-card border border-line shadow-book dark:shadow-book-dark transition-transform hover:-translate-y-0.5">
          <div>
            <div class="flex items-center justify-between gap-2 mb-4">
              <button type="button" data-action="toggle-status" data-id="${book.id}"
                title="Haz clic para cambiar estado"
                class="px-2.5 py-1 rounded-md text-xs font-mono font-medium cursor-pointer transition-opacity hover:opacity-80 ${badgeClasses}">
                ${isRead ? '✓ LEÍDO' : '◷ POR LEER'}
              </button>

              <div class="flex items-center gap-0.5" aria-label="Puntuación">
                ${renderStars(book)}
              </div>
            </div>

            <h3 class="font-serif text-2xl font-semibold leading-snug">${escapeHtml(book.title)}</h3>
            <p class="text-xs font-mono text-muted mt-1 mb-4">${escapeHtml(book.author)}</p>

            <p class="text-sm text-muted leading-relaxed ${
              book.notes ? 'italic border-l-2 border-line-strong pl-3' : 'opacity-60'
            }">
              ${book.notes ? `“${escapeHtml(book.notes)}”` : 'Sin comentario personal aún.'}
            </p>
          </div>

          <div class="flex items-center justify-between pt-5 mt-5 border-t border-line/70 text-xs font-mono">
            <button type="button" data-action="edit" data-id="${book.id}"
              class="text-muted hover:text-accent-text cursor-pointer">
              Editar reseña
            </button>
            <button type="button" data-action="delete" data-id="${book.id}"
              class="text-muted hover:text-danger cursor-pointer">
              Eliminar
            </button>
          </div>
        </article>
      `;
    })
    .join('');
}

// Escapar HTML para evitar inyección en comentarios
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// Delegación de eventos en la cuadrícula de libros
booksGrid.addEventListener('click', (e) => {
  const target = e.target.closest('[data-action]');
  if (!target) return;

  const { action, id, rating } = target.dataset;
  const bookIndex = books.findIndex((b) => b.id === id);
  if (bookIndex === -1) return;

  if (action === 'rate') {
    books[bookIndex].rating = Number(rating);
    saveBooks();
    renderBooks();
  } else if (action === 'toggle-status') {
    books[bookIndex].status = books[bookIndex].status === 'read' ? 'wishlist' : 'read';
    saveBooks();
    renderBooks();
  } else if (action === 'edit') {
    openModal(books[bookIndex]);
  } else if (action === 'delete') {
    books.splice(bookIndex, 1);
    saveBooks();
    renderBooks();
  }
});

// Filtros
filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    currentFilter = btn.dataset.filter;
    filterButtons.forEach((b) => {
      b.classList.remove('bg-ink', 'text-surface');
      b.classList.add('border', 'border-line-strong');
      b.setAttribute('aria-pressed', 'false');
    });
    btn.classList.add('bg-ink', 'text-surface');
    btn.classList.remove('border', 'border-line-strong');
    btn.setAttribute('aria-pressed', 'true');
    renderBooks();
  });
});

// Modal (Abrir, Cerrar y Guardar)
function openModal(book = null) {
  document.getElementById('modal-title').textContent = book ? 'Editar libro' : 'Añadir libro';
  document.getElementById('book-id').value = book ? book.id : '';
  document.getElementById('book-title').value = book ? book.title : '';
  document.getElementById('book-author').value = book ? book.author : '';
  document.getElementById('book-status').value = book ? book.status : 'read';
  document.getElementById('book-rating').value = book ? String(book.rating) : '0';
  document.getElementById('book-notes').value = book ? book.notes : '';
  modal.showModal();
}

document.getElementById('open-modal-btn').addEventListener('click', () => openModal());
document.getElementById('hero-add-btn').addEventListener('click', () => openModal());
document.getElementById('close-modal-btn').addEventListener('click', () => modal.close());
document.getElementById('cancel-modal-btn').addEventListener('click', () => modal.close());

bookForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const id = document.getElementById('book-id').value;
  const bookData = {
    id: id || String(Date.now()),
    title: document.getElementById('book-title').value.trim(),
    author: document.getElementById('book-author').value.trim(),
    status: document.getElementById('book-status').value,
    rating: Number(document.getElementById('book-rating').value),
    notes: document.getElementById('book-notes').value.trim()
  };

  if (id) {
    const idx = books.findIndex((b) => b.id === id);
    if (idx !== -1) books[idx] = bookData;
  } else {
    books.unshift(bookData);
  }

  saveBooks();
  renderBooks();
  modal.close();
});

// Alternar modo claro / oscuro
themeToggle.setAttribute('aria-pressed', String(document.documentElement.classList.contains('dark')));

themeToggle.addEventListener('click', () => {
  const isDark = document.documentElement.classList.toggle('dark');
  themeToggle.setAttribute('aria-pressed', String(isDark));
  try {
    localStorage.setItem('estante-theme', isDark ? 'dark' : 'light');
  } catch {}
});

// Menú móvil
function setMenu(open) {
  mobileMenu.classList.toggle('hidden', !open);
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  menuToggle.textContent = open ? '✕' : '☰';
}

menuToggle.addEventListener('click', () => {
  setMenu(mobileMenu.classList.contains('hidden'));
});

mobileMenu.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => setMenu(false));
});

// Inicializar renderizado
renderBooks();