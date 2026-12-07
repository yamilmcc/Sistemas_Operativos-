/** Panel de configuración: S.O., particiones, política, paso y tabla de trabajos. */
class ConfigPanel {
  static EXAMPLE_JOBS = [
    { name: 'P1', size: 4, burst: 0.3 },
    { name: 'P2', size: 2, burst: 0.1 },
    { name: 'P3', size: 7, burst: 0.5 },
    { name: 'P4', size: 15, burst: 0.4 },
    { name: 'P5', size: 8, burst: 0.8 },
    { name: 'P6', size: 12, burst: 0.2 },
  ];

  constructor(root) {
    this.root = root;
    this.build();
    this.loadExample();
  }

  build() {
    this.os = h('input', { type: 'number', min: 0, step: 1, id: 'cfg-os' });
    this.parts = h('input', { type: 'text', id: 'cfg-parts', placeholder: '4, 10, 16' });
    this.policy = h('select', { id: 'cfg-policy' },
      PolicyFactory.list().map((p) => h('option', { value: p.key }, p.label)));
    this.step = h('input', { type: 'number', min: 0.01, step: 0.01, id: 'cfg-step' });
    this.tbody = h('tbody');

    const field = (label, input, hint) =>
      h('label', { class: 'field' }, h('span', {}, label), input, hint ? h('small', {}, hint) : null);

    this.root.append(
      h('div', { class: 'fields' },
        field('Memoria del S.O. (K)', this.os),
        field('Particiones fijas (K)', this.parts, 'separadas por coma'),
        field('Política de asignación', this.policy),
        field('Paso de tiempo (s)', this.step)),
      h('table', { class: 'jobs-input' },
        h('thead', {}, h('tr', {}, ['Trabajo', 'Memoria (K)', 'Estancia (s)', 'Llegada (s)', ''].map((t) => h('th', {}, t)))),
        this.tbody),
      h('button', { type: 'button', class: 'link', onClick: () => this.addRow() }, 'Agregar trabajo'));
  }

  addRow(job = {}) {
    const name = job.name || `P${this.tbody.children.length + 1}`;
    const cell = (type, val, extra = {}) => h('td', {}, h('input', { type, value: val, ...extra }));
    const row = h('tr', {},
      cell('text', name),
      cell('number', job.size ?? 1, { min: 1, step: 1 }),
      cell('number', job.burst ?? 0.1, { min: 0.01, step: 0.01 }),
      cell('number', job.arrival ?? 0, { min: 0, step: 0.1 }),
      h('td', {}, h('button', { type: 'button', class: 'icon', title: 'Quitar trabajo', onClick: () => row.remove() }, '×')));
    this.tbody.append(row);
  }

  loadExample() {
    this.os.value = 10;
    this.parts.value = '4, 10, 16';
    this.policy.value = 'worst';
    this.step.value = 0.1;
    this.tbody.replaceChildren();
    ConfigPanel.EXAMPLE_JOBS.forEach((j) => this.addRow(j));
  }

  /** Lee y valida la configuración. Lanza Error con un mensaje claro. */
  read() {
    const osSize = Number(this.os.value);
    if (!Number.isFinite(osSize) || osSize < 0) throw new Error('La memoria del S.O. debe ser un número mayor o igual a 0.');

    const sizes = this.parts.value.split(/[,;\s]+/).filter(Boolean).map(Number);
    if (sizes.length === 0 || sizes.some((s) => !Number.isFinite(s) || s <= 0))
      throw new Error('Indica al menos una partición con tamaños positivos, por ejemplo: 4, 10, 16.');
    sizes.sort((a, b) => a - b);

    const step = Number(this.step.value);
    if (!(step > 0)) throw new Error('El paso de tiempo debe ser mayor que 0.');

    const jobs = [...this.tbody.children].map((tr, i) => {
      const [n, s, b, a] = [...tr.querySelectorAll('input')].map((el) => el.value);
      const job = { name: n.trim() || `P${i + 1}`, size: Number(s), burst: Number(b), arrival: Number(a) };
      if (!(job.size > 0) || !(job.burst > 0) || !(job.arrival >= 0))
        throw new Error(`Revisa los datos de ${job.name}: memoria y estancia deben ser positivas.`);
      return job;
    });
    if (jobs.length === 0) throw new Error('Agrega al menos un trabajo.');
    if (new Set(jobs.map((j) => j.name)).size !== jobs.length) throw new Error('Los nombres de los trabajos deben ser únicos.');

    return { osSize, sizes, policyKey: this.policy.value, step, jobs };
  }
}
