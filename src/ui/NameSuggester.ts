import {
  findName,
  KURDISH_NAMES,
  type KurdName,
  type NameGender,
} from '../story/names';

export type NameFilter = 'tumu' | NameGender;

export interface NameSuggesterOptions {
  /** Başlangıçta otomatik rastgele bir ad seçilsin mi? (varsayılan: true) */
  initialRandom?: boolean;
  /** Başlangıçta metin kutusuna yazılacak kayıtlı ad (varsa ilk rastgele seçimin yerine konur). */
  initialValue?: string;
  /** Ad değiştiğinde çağrılır (ör. karakter oluşturma ekranı için). */
  onChange?: (name: string, entry?: KurdName) => void;
  /** Kullanıcı "Onayla" dediğinde ya da Enter'a bastığında çağrılır. */
  onConfirm?: (name: string, entry?: KurdName) => void;
}

const FILTERS: { id: NameFilter; label: string }[] = [
  { id: 'tumu', label: 'Tümü' },
  { id: 'kadin', label: 'Kadın' },
  { id: 'erkek', label: 'Erkek' },
];

/**
 * Kurmancî ad önerici bileşeni (#93).
 * Bağımsız modalda veya ileride karakter oluşturma ekranının (#88) içine yerleştirilerek kullanılabilir.
 */
export class NameSuggester {
  private filter: NameFilter = 'tumu';
  private current: KurdName | undefined;
  private readonly seen = new Set<string>();
  private readonly input: HTMLInputElement;
  private readonly noteEl: HTMLDivElement;
  private readonly filterBtns = new Map<NameFilter, HTMLButtonElement>();

  constructor(
    root: HTMLElement,
    private readonly opts: NameSuggesterOptions = {},
  ) {
    const filtersRow = document.createElement('div');
    filtersRow.className = 'name-filters';
    filtersRow.setAttribute('role', 'group');
    filtersRow.setAttribute('aria-label', 'Ad filtresi');

    for (const f of FILTERS) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'name-chip';
      btn.textContent = f.label;
      btn.addEventListener('click', () => this.setFilter(f.id));
      filtersRow.appendChild(btn);
      this.filterBtns.set(f.id, btn);
    }

    const inputRow = document.createElement('div');
    inputRow.className = 'name-input-row';

    this.input = document.createElement('input');
    this.input.type = 'text';
    this.input.className = 'name-input';
    this.input.maxLength = 32;
    this.input.placeholder = 'İsim yaz ya da rastgele seç…';
    this.input.setAttribute('aria-label', 'Karakter ismi');
    this.input.addEventListener('input', () => this.syncFromInput());
    this.input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        this.confirm();
      }
    });

    const randomBtn = document.createElement('button');
    randomBtn.type = 'button';
    randomBtn.className = 'nav-btn name-random-btn';
    randomBtn.textContent = '🎲 Rastgele Ad';
    randomBtn.addEventListener('click', () => this.pickRandom());

    inputRow.append(this.input, randomBtn);

    this.noteEl = document.createElement('div');
    this.noteEl.className = 'name-note';
    this.noteEl.setAttribute('aria-live', 'polite');

    const footerEl = document.createElement('div');
    footerEl.className = 'name-footer';

    const countEl = document.createElement('span');
    countEl.className = 'name-count';
    countEl.textContent = `${KURDISH_NAMES.length} Kurmancî ad`;

    const confirmBtn = document.createElement('button');
    confirmBtn.type = 'button';
    confirmBtn.className = 'btn primary name-confirm-btn';
    confirmBtn.textContent = 'Onayla';
    confirmBtn.addEventListener('click', () => this.confirm());

    footerEl.append(countEl, confirmBtn);

    root.replaceChildren(filtersRow, inputRow, this.noteEl, footerEl);
    this.updateFilterButtons();

    if (opts.initialValue?.trim()) {
      this.input.value = opts.initialValue.trim();
      this.current = findName(this.input.value);
      this.renderNote();
    } else if (opts.initialRandom !== false) this.pickRandom();
    else this.renderNote();
  }

  /** Geçerli metin kutusundaki adı döndürür. */
  get value(): string {
    return this.input.value.trim();
  }

  /** Cinsiyet filtresini değiştirir ve yeni bir rastgele ad önerir. */
  setFilter(next: NameFilter): void {
    if (this.filter === next) return;
    this.filter = next;
    this.updateFilterButtons();
    this.pickRandom();
  }

  /** Seçili filtreye göre rastgele bir Kurmancî ad önerir; tüm liste gezilmeden aynı ad tekrar gelmez. */
  pickRandom(): void {
    const gender = this.filter === 'tumu' ? undefined : this.filter;
    const pool = gender ? KURDISH_NAMES.filter((n) => n.gender === gender) : KURDISH_NAMES;
    let remaining: readonly KurdName[] = pool.filter((n) => !this.seen.has(n.name));
    if (remaining.length === 0) {
      // Tüm liste gösterildiyse yalnızca bu havuzun geçmişini sıfırla, son adı hemen tekrarlama
      for (const n of pool) this.seen.delete(n.name);
      const last = this.current?.name ?? this.value;
      remaining = pool.length > 1 && last ? pool.filter((n) => n.name !== last) : pool;
    }
    const picked = remaining[Math.floor(Math.random() * remaining.length)];
    this.seen.add(picked.name);
    this.current = picked;
    this.input.value = picked.name;
    this.renderNote();
    this.opts.onChange?.(picked.name, picked);
  }

  /** Metin kutusuna odaklanır (modal açılırken kullanışlı). */
  focus(): void {
    this.input.focus();
  }

  /** Geçerli ismi onaylar; boşsa odağı kutuya geri verir. */
  confirm(): void {
    const name = this.value;
    if (!name) {
      this.input.focus();
      return;
    }
    this.opts.onConfirm?.(name, this.current);
  }

  private syncFromInput(): void {
    this.current = findName(this.input.value);
    this.renderNote();
    this.opts.onChange?.(this.value, this.current);
  }

  private updateFilterButtons(): void {
    for (const [id, btn] of this.filterBtns) {
      const active = id === this.filter;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    }
  }

  private renderNote(): void {
    this.noteEl.replaceChildren();
    if (this.current) {
      const label = document.createElement('strong');
      label.textContent = this.current.name;

      const sep = document.createTextNode(' — ');
      const meaning = document.createElement('span');
      meaning.textContent = this.current.meaning;

      this.noteEl.append(label, sep, meaning);
      return;
    }

    const empty = document.createElement('span');
    empty.className = 'name-note-muted';
    empty.textContent = this.value
      ? 'Özel ad — listeden anlamlı bir öneri için “Rastgele Ad” düğmesine basabilirsin.'
      : 'Rastgele bir Kurmancî ad önermek için “Rastgele Ad” düğmesine bas.';
    this.noteEl.append(empty);
  }
}
