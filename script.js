
'use strict';

/* =============================================================
    ╔══════════════════════════════════════════════════════════╗
    ║  CONFIGURAÇÕES — Edite aqui as informações da sua loja  ║
    ╚══════════════════════════════════════════════════════════╝
============================================================= */
const CONFIG = {
  whatsapp: '5512981007316',       // ← TROQUE PELO SEU NÚMERO
  storeName: 'Prime Wear',          // ← NOME DA LOJA
  defaultMessage: 'Olá! Tenho interesse em um produto do catálogo.',
};

/* =============================================================
    ╔══════════════════════════════════════════════════════════╗
    ║  PRODUTOS — Adicione, edite ou remova produtos aqui     ║
    ╚══════════════════════════════════════════════════════════╝

    ⚠️  COMO ADICIONAR UM PRODUTO NOVO:
    1. Copie um bloco { ... } existente
    2. Cole no final do array (antes do último ])
    3. Troque todos os campos com as informações do novo produto
    4. Garanta que o "id" seja único (use números sequenciais)
    5. Para imagens reais: substitua "emoji" por um campo "img"
      e adapte o card para exibir uma <img> tag

    CAMPOS DE CADA PRODUTO:
    - id        : número único (não repita)
    - name      : nome completo do tênis
    - brand     : marca (Nike | Adidas | Jordan | Mizuno)
    - code      : código único do produto
    - sizes     : array de tamanhos disponíveis
    - colors    : array de cores disponíveis
    - color     : cor principal para o filtro
    - model     : tipo (Casual | Corrida | Basquete | Streetwear)
    - description: texto descritivo do produto
    - emoji     : emoji ou ícone do produto (temporário)
    - gradient  : gradiente de fundo do card
    - badge     : etiqueta (opcional: "new" | "hot" | "")
    - badgeText : texto da etiqueta
============================================================= */
const PRODUCTS = [
  {
    id: 1,
    name: "Camiseta Oversized Prime",
    brand: "Prime Wear",
    sizes: ["P","M","G","GG"],
    model: "Oversized",
  },
  {
    id: 2,
    name: "Camiseta Oversized Prime",
    brand: "Prime Wear",
    sizes: ["P","M","G","GG"],
    model: "Oversized",
  },
  {
    id: 3,
    name: "Camiseta Oversized Prime",
    brand: "Prime Wear",
    sizes: ["P","M","G","GG"],
    model: "Oversized",
  },
  {
    id: 4,
    name: "Nike Air Force 1 '07",
    brand: "Nike",
    code: "AF1-07-WHT",
    sizes: ["37","38","39","40","41","42","43","44"],
    colors: ["Branco"],
    color: "Branco",
    model: "Casual",
    description: "Um ícone intemporal. O Nike Air Force 1 '07 apresenta o design clássico com tecnologia Air de amortecimento para conforto máximo no dia a dia. Couro premium e sola de borracha durável.",
    emoji: "👟",
    gradient: "linear-gradient(135deg,#e8e8e8,#f8f8f8)",
    badge: "new",
    badgeText: "Novo",
  },
  {
    id: 5,
    name: "Nike Air Max 90",
    brand: "Nike",
    code: "AM90-BLK",
    sizes: ["38","39","40","41","42","43"],
    colors: ["Preto"],
    color: "Preto",
    model: "Corrida",
    description: "Clássico atemporal com tecnologia Air Max visível no calcanhar. Design icônico dos anos 90 com amortecimento superior e estilo inconfundível para o dia a dia.",
    emoji: "👟",
    gradient: "linear-gradient(135deg,#1a1a1a,#3d3d3d)",
    badge: "hot",
    badgeText: "Hot",
  },
  {
    id: 6,
    name: "Nike Dunk Low Retro",
    brand: "Nike",
    code: "DL-RET-GRY",
    sizes: ["37","38","39","40","41","42"],
    colors: ["Cinza"],
    color: "Cinza",
    model: "Streetwear",
    description: "O Dunk Low Retro traz de volta o estilo clássico de basquete dos anos 80 em versão streetwear contemporânea. Couro e camurça de alta qualidade.",
    emoji: "👟",
    gradient: "linear-gradient(135deg,#c8c8c8,#e8e8e8)",
    badge: "",
    badgeText: "",
  },
];

/* =============================================================
    MAPA DE CORES — Adicione aqui qualquer cor nova
    Formato: 'Nome da cor no produto': '#hexadecimal'
    Se a cor não estiver aqui, aparecerá com cinza neutro.
============================================================= */
const COLOR_MAP = {
  'Branco':    '#f0f0f0',
  'Preto':     '#111111',
  'Cinza':     '#888888',
  'Vermelho':  '#ce0000',
  'Azul':      '#003087',
  'Verde':     '#1a7f4b',
  'Amarelo':   '#f5c800',
  'Laranja':   '#e85d00',
  'Rosa':      '#e91e8c',
  'Roxo':      '#6b21a8',
  'Marrom':    '#7c4a2d',
  'Bege':      '#d4b896',
};

/* =============================================================
    ESTADO DA APLICAÇÃO
============================================================= */
let state = {
  filters: {
    brand: 'all',
    size: 'all',
    'clothing-size': 'all',
    color: 'all',
    model: 'all',
  },
  search: '',
  sort: 'default',
  currentProduct: null,
  selectedSize: null,
};

/* =============================================================
    WHATSAPP — Geração de links inteligentes

    ⚠️  Esta função cria a mensagem automática quando o
    usuário clica em "Tenho Interesse".
    Para personalizar a mensagem, edite o template abaixo.
============================================================= */

function buildWALink(product, size = null) {
  const sizeText = size ? `, tamanho ${size}` : '';
  // ← Edite esta mensagem para personalizar o texto enviado:
  const msg = `Olá! Tenho interesse no *${product.name}* (Código: ${product.code}${sizeText}). Poderia me passar mais informações? 😊`;
  const encoded = encodeURIComponent(msg);
  return `https://wa.me/${CONFIG.whatsapp}?text=${encoded}`;
}

function buildWAGeneral() {
  const msg = CONFIG.defaultMessage;
  return `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;
}

/* =============================================================
    TOAST — Notificação visual
============================================================= */
function showToast(msg = 'Abrindo WhatsApp...') {
  const toast = document.getElementById('toast');
  const toastMsg = document.getElementById('toast-msg');
  toastMsg.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3500);
}

/* =============================================================
    RENDER PRODUTOS — Renderiza os cards no grid
============================================================= */
function getFilteredProducts() {
  let list = [...PRODUCTS];

  // Filtro: busca textual
  if (state.search.trim()) {
    const q = state.search.toLowerCase();
    list = list.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.code.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q)
    );
  }

  // Filtro: marca
  if (state.filters.brand !== 'all') {
    list = list.filter(p => p.brand === state.filters.brand);
  }

  // Filtro: tamanho
  if (state.filters.size !== 'all') {
    list = list.filter(p => p.sizes.includes(state.filters.size));
  }

  if (state.filters['clothing-size'] !== 'all') {
    list = list.filter(p => p.sizes.includes(state.filters['clothing-size']));
  }

  // Filtro: cor — checa tanto o campo "color" quanto o array "colors"
  if (state.filters.color !== 'all') {
    list = list.filter(p => {
      const inArray = Array.isArray(p.colors) && p.colors.includes(state.filters.color);
      const inSingle = p.color === state.filters.color;
      return inArray || inSingle;
    });
  }

  // Filtro: modelo
  if (state.filters.model !== 'all') {
    list = list.filter(p => p.model === state.filters.model);
  }

  // Ordenação
  if (state.sort === 'name-asc') list.sort((a,b) => a.name.localeCompare(b.name));
  if (state.sort === 'name-desc') list.sort((a,b) => b.name.localeCompare(a.name));
  if (state.sort === 'brand') list.sort((a,b) => a.brand.localeCompare(b.brand));

  return list;
}

function renderProducts() {

  // Reconstrói os chips de cor sempre que o catálogo é renderizado
  buildColorChips();

  const grid = document.getElementById('products-grid');
  const list = getFilteredProducts();

  document.getElementById('product-count').textContent = list.length;

  if (list.length === 0) {
    grid.innerHTML = `
      <div class="empty-state" role="status">
        <div class="empty-state-icon" aria-hidden="true">🔍</div>
        <h3>Nenhum produto encontrado</h3>
        <p>Tente ajustar os filtros ou a busca para encontrar o que procura.</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = list.map((p, i) => `
    <article
      class="product-card"
      role="listitem"
      tabindex="0"
      aria-label="${p.name} — ${p.brand} — Código: ${p.code}"
      style="transition-delay: ${Math.min(i * 60, 400)}ms"
      onclick="openModal(${p.id})"
      onkeydown="if(event.key==='Enter'||event.key===' ')openModal(${p.id})"
    >
      <!-- Imagem / Visual do produto -->
      <div class="card-img-wrap">
        <div class="card-img-bg" style="background: ${p.gradient}" aria-hidden="true">
          ${p.emoji}
        </div>
        ${p.badge ? `<span class="card-badge ${p.badge}" aria-label="${p.badgeText}">${p.badgeText}</span>` : ''}
        <div class="card-actions-overlay" aria-hidden="true">
          <button class="btn-view-quick" tabindex="-1">Ver detalhes</button>
        </div>
      </div>

      <!-- Informações do produto -->
      <div class="card-body">
        <p class="card-brand">${p.brand}</p>
        <h3 class="card-name">${p.name}</h3>
        <p class="card-code"># ${p.code}</p>

        <!-- Tamanhos disponíveis -->
        <div class="card-sizes" aria-label="Tamanhos disponíveis">
          ${p.sizes.slice(0, 5).map(s => `<span class="card-size-tag">${s}</span>`).join('')}
          ${p.sizes.length > 5 ? `<span class="card-size-tag">+${p.sizes.length - 5}</span>` : ''}
        </div>

        <!-- Botões de ação -->
        <div class="card-footer">
          <button
            class="btn-interest"
            aria-label="Tenho interesse em ${p.name}"
            onclick="event.stopPropagation(); handleInterest(${p.id})"
          >
            Tenho Interesse
          </button>
          <a
            href="${buildWALink(p)}"
            class="btn-wa-card"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Enviar ${p.name} pelo WhatsApp"
            onclick="event.stopPropagation(); showToast('Abrindo WhatsApp com o produto!')"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            WA
          </a>
        </div>
      </div>
    </article>
  `).join('');

  // Animação de entrada com IntersectionObserver
  requestAnimationFrame(() => {
    const cards = grid.querySelectorAll('.product-card');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          observer.unobserve(e.target);
        }
      });
    }, { threshold: 0.1 });
    cards.forEach(c => observer.observe(c));
  });

  updateFilterBadge();
}

/* =============================================================
    MODAL — Abre detalhes do produto
============================================================= */
function openModal(id) {
  const product = PRODUCTS.find(p => p.id === id);
  if (!product) return;
  state.currentProduct = product;
  state.selectedSize = null;

  // Preenche os dados do modal
  document.getElementById('modal-gallery').style.background = product.gradient;
  document.getElementById('modal-emoji').textContent = product.emoji;
  document.getElementById('modal-brand').textContent = product.brand;
  document.getElementById('modal-product-name').textContent = product.name;
  document.getElementById('modal-code').textContent = `# ${product.code}`;
  document.getElementById('modal-desc').textContent = product.description;

  // Renderiza os botões de tamanho
  const sizesEl = document.getElementById('modal-sizes');
  sizesEl.innerHTML = product.sizes.map(s => `
    <button
      class="modal-size-btn"
      aria-label="Tamanho ${s}"
      onclick="selectSize('${s}', this)"
    >${s}</button>
  `).join('');

  // Define o link do WhatsApp
  updateModalWALink();

  // Abre o overlay
  const overlay = document.getElementById('modal-overlay');
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';

  // Foco acessível
  setTimeout(() => document.getElementById('modal-close').focus(), 100);
}

function closeModal() {
  document.getElementById('modal-overlay').classList.remove('open');
  document.body.style.overflow = '';
  state.currentProduct = null;
  state.selectedSize = null;
}

function selectSize(size, btn) {
  // Deseleciona todos e seleciona o clicado
  document.querySelectorAll('.modal-size-btn').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
  state.selectedSize = size;
  updateModalWALink();
}

function updateModalWALink() {
  if (!state.currentProduct) return;
  const link = buildWALink(state.currentProduct, state.selectedSize);
  const btn = document.getElementById('btn-wa-modal');
  btn.href = link;
  btn.onclick = () => showToast('Abrindo WhatsApp...');
}

/* Botão "Tenho Interesse" no card → abre modal */
function handleInterest(id) {
  openModal(id);
}

/* =============================================================
    CHIPS DE COR — Gerados dinamicamente a partir dos produtos
    Toda vez que um produto novo tiver uma cor diferente,
    ela aparece automaticamente como opção de filtro.
============================================================= */
function buildColorChips() {
  // Coleta todas as cores únicas dos produtos (checa color E colors)
  const allColors = new Set();
  PRODUCTS.forEach(p => {
    if (Array.isArray(p.colors)) p.colors.forEach(c => allColors.add(c));
    if (p.color) allColors.add(p.color);
  });

  const container = document.getElementById('color-chips-container');
  if (!container) return;

  // Botão "Todas"
  let html = `
    <button
      class="color-chip active"
      data-filter="color"
      data-value="all"
      aria-label="Todas as cores"
      onclick="setFilter('color','all',this)"
    >
      <span class="color-dot" style="background:linear-gradient(135deg,#fff,#000);border-color:#aaa"></span>
      Todas
    </button>
  `;

  // Um chip por cor encontrada nos produtos
  allColors.forEach(cor => {
    const hex = COLOR_MAP[cor] || '#aaaaaa';
    // Borda visível para cores claras
    const borderStyle = (cor === 'Branco' || cor === 'Bege') ? 'border-color:#ccc' : '';
    html += `
      <button
        class="color-chip"
        data-filter="color"
        data-value="${cor}"
        aria-label="Filtrar por ${cor}"
        onclick="setFilter('color','${cor}',this)"
      >
        <span class="color-dot" style="background:${hex};${borderStyle}"></span>
        ${cor}
      </button>
    `;
  });

  container.innerHTML = html;

  // Restaura o chip ativo conforme o estado atual do filtro
  container.querySelectorAll('.color-chip').forEach(c => {
    c.classList.toggle('active', c.dataset.value === state.filters.color);
  });
}

/* =============================================================
    FILTROS
============================================================= */
function setFilter(type, value, btn) {
  state.filters[type] = value;
  // Atualiza os chips ativos
  document.querySelectorAll(`[data-filter="${type}"]`).forEach(c => {
    c.classList.toggle('active', c.dataset.value === value);
  });
  renderProducts();
}

function filterByBrand(brand) {
  // Atalho: filtra pela marca e rola até o catálogo
  state.filters.brand = brand;
  document.querySelectorAll('[data-filter="brand"]').forEach(c => {
    c.classList.toggle('active', c.dataset.value === brand);
  });
  renderProducts();
  document.getElementById('catalogo').scrollIntoView({ behavior: 'smooth' });
}

function filterByModel(model) {
  state.filters.model = model;
  document.querySelectorAll('[data-filter="model"]').forEach(c => {
    c.classList.toggle('active', c.dataset.value === model);
  });
  renderProducts();
  document.getElementById('catalogo').scrollIntoView({ behavior: 'smooth' });
}

function clearFilters() {
  state.filters = { brand: 'all', size: 'all', color: 'all', model: 'all' };
  state.search = '';
  document.getElementById('search-input').value = '';
  document.getElementById('search-mobile').value = '';
  document.querySelectorAll('.chip').forEach(c => {
    c.classList.toggle('active', c.dataset.value === 'all');
  });
  document.querySelectorAll('.color-chip').forEach(c => {
    c.classList.toggle('active', c.dataset.value === 'all');
  });
  renderProducts();
}

function sortProducts() {
  state.sort = document.getElementById('sort-select').value;
  renderProducts();
}

function updateFilterBadge() {
  const active = Object.values(state.filters).filter(v => v !== 'all').length;
  document.getElementById('filter-count-badge').textContent = active;
}

/* =============================================================
    PESQUISA — Busca inteligente em tempo real
============================================================= */
function handleSearch(value) {
  state.search = value;
  renderProducts();
}

// Debounce para performance na pesquisa
function debounce(fn, delay) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}
const debouncedSearch = debounce(handleSearch, 300);

document.getElementById('search-input').addEventListener('input', e => {
  debouncedSearch(e.target.value);
});
document.getElementById('search-mobile').addEventListener('input', e => {
  document.getElementById('search-input').value = e.target.value;
  debouncedSearch(e.target.value);
});

/* =============================================================
    MENU MOBILE
============================================================= */
let menuOpen = false;
function closeMenu() {
  menuOpen = false;
  document.getElementById('nav-mobile').classList.remove('open');
  document.getElementById('btn-menu').setAttribute('aria-expanded', 'false');
}
document.getElementById('btn-menu').addEventListener('click', () => {
  menuOpen = !menuOpen;
  document.getElementById('nav-mobile').classList.toggle('open', menuOpen);
  document.getElementById('btn-menu').setAttribute('aria-expanded', String(menuOpen));
});

/* =============================================================
    SIDEBAR MOBILE — Toggle de filtros
============================================================= */
document.getElementById('btn-filter-mobile').addEventListener('click', function() {
  const sidebar = document.getElementById('sidebar');
  sidebar.classList.toggle('mobile-open');
  const isOpen = sidebar.classList.contains('mobile-open');
  this.setAttribute('aria-expanded', String(isOpen));
});

/* =============================================================
    MODAL — Fechar com ESC ou clique no overlay
============================================================= */
document.getElementById('modal-close').addEventListener('click', closeModal);
document.getElementById('modal-overlay').addEventListener('click', e => {
  if (e.target === e.currentTarget) closeModal();
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});

/* =============================================================
    HEADER — Efeito ao rolar a página
============================================================= */
window.addEventListener('scroll', () => {
  document.getElementById('site-header').classList.toggle('scrolled', window.scrollY > 20);
}, { passive: true });

/* =============================================================
    SCROLL ANIMATIONS — Elementos aparecem ao entrar na viewport
============================================================= */
const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('in-view');
      fadeObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });
document.querySelectorAll('.fade-in').forEach(el => fadeObserver.observe(el));

/* =============================================================
    WHATSAPP — Links gerais da loja
============================================================= */
function setGeneralWALinks() {
  const generalLink = buildWAGeneral();
  ['btn-wa-header','btn-wa-about','btn-wa-social','btn-wa-footer-link','btn-wa-bottom'].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.href = generalLink;
      el.target = '_blank';
      el.rel = 'noopener noreferrer';
    }
  });
}
setGeneralWALinks();

/* =============================================================
    LAZY LOADING — Imagens reais (quando adicionar fotos)
    Substitua os emojis por <img> com loading="lazy" e use:
    const imgs = document.querySelectorAll('img[data-src]');
    const imgObs = new IntersectionObserver(...)
============================================================= */

/* =============================================================
    INICIALIZAÇÃO — Renderiza os produtos ao carregar
============================================================= */
document.addEventListener('DOMContentLoaded', () => {
  buildColorChips(); // gera chips de cor a partir dos produtos
  renderProducts();
});

// Fallback caso DOMContentLoaded já tenha disparado
if (document.readyState !== 'loading') {
  buildColorChips();
  renderProducts();
}

/* =============================================================
    DARK MODE — Alternância de tema com persistência
============================================================= */
(function() {
  const html = document.documentElement;
  const KEY = 'primewear-theme';

  // Aplica o tema salvo — padrão é ESCURO
  const saved = localStorage.getItem(KEY);
  if (saved !== 'light') {
    html.classList.add('dark');
  }

  function updateIcon() {

  const isDark = html.classList.contains('dark');

  const icon = document.getElementById('theme-icon');

  if (!icon) return;

  icon.className = isDark
    ? 'ri-sun-line'
    : 'ri-moon-line';

  document.getElementById('btn-theme').setAttribute(
    'aria-label',
    isDark
      ? 'Ativar modo claro'
      : 'Ativar modo escuro'
  );
}

  // Sincroniza ícone na carga
  updateIcon();

  document.getElementById('btn-theme').addEventListener('click', function() {
    html.classList.toggle('dark');
    const isDark = html.classList.contains('dark');
    localStorage.setItem(KEY, isDark ? 'dark' : 'light');
    updateIcon();
  });
})();

