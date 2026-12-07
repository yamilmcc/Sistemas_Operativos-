/**
 * Diagrama de memoria vs. tiempo (como la hoja de cálculo del taller):
 * filas = particiones, columnas = ticks. Clic en una columna para ver ese instante.
 */
class MemoryGrid {
  constructor(container, onSelect) {
    this.container = container;
    this.onSelect = onSelect;
    this.cellW = 46;
    this.kPx = 14;
    this.labelW = 64;
  }

  render(result) {
    this.result = result;
    const { cellW, kPx, labelW } = this;
    const { sizes, osSize } = result.config;
    const n = result.snapshots.length;
    const plotW = n * cellW;
    const jobs = result.jobs;

    const labels = h('div', { class: 'grid-labels', style: { width: `${labelW}px` } },
      sizes.map((s) => h('div', { class: 'grid-label', style: { height: `${s * kPx}px` } }, fmtK(s))));

    const rows = sizes.map((size, pi) => {
      const row = h('div', { class: 'prow', style: { height: `${size * kPx}px`, width: `${plotW}px` } });
      jobs.filter((j) => j.hasStarted && j.partitionIndex === pi).forEach((j) => {
        const left = j.startTick * cellW;
        const width = j.durationTicks * cellW;
        row.append(h('div', {
          class: 'block job',
          title: `${j.name}: ${j.size}K, ${fmtT(j.burst)} s`,
          style: { left: `${left}px`, width: `${width}px`, height: `${j.size * kPx}px`, background: Palette.forJob(j.name, jobs) },
        }, h('b', {}, j.name), h('span', {}, fmtK(j.size))));
        if (size > j.size) {
          row.append(h('div', {
            class: 'block fi',
            style: { left: `${left}px`, width: `${width}px`, top: `${j.size * kPx}px`, height: `${(size - j.size) * kPx}px` },
          }, `F.I. ${fmtK(size - j.size)}`));
        }
      });
      return row;
    });

    this.selector = h('div', { class: 'col-selector', style: { width: `${cellW}px` } });
    const plot = h('div', {
      class: 'plot',
      style: { width: `${plotW}px`, backgroundSize: `${cellW}px 100%` },
      onClick: (e) => {
        const x = e.clientX - plot.getBoundingClientRect().left;
        this.onSelect(Math.min(n - 1, Math.max(0, Math.floor(x / cellW))));
      },
    }, rows, this.selector);

    const axis = h('div', { class: 'axis', style: { width: `${plotW}px` } },
      result.snapshots.map((s) => h('span', { style: { width: `${cellW}px` } }, fmtT(s.time))));

    this.container.replaceChildren(
      h('div', { class: 'grid-os', style: { width: `${labelW + plotW}px` } }, `Sistemas Operativos — ${fmtK(osSize)}`),
      h('div', { class: 'grid-body' },
        labels,
        h('div', {}, plot, axis)),
      h('p', { class: 'grid-note' }, 'Eje horizontal: tiempo en segundos. Haz clic en una columna para ver ese instante.'));
  }

  select(tick) {
    if (this.selector) this.selector.style.left = `${tick * this.cellW}px`;
  }
}
