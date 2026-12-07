/** Vista vertical de la memoria en un instante: S.O. + particiones + colas. */
class MemoryColumn {
  constructor(container) {
    this.container = container;
    this.kPx = 9;
  }

  render(result, snapshot) {
    const { kPx } = this;
    const jobs = result.jobs;
    const os = h('div', { class: 'mem-os', style: { height: `${Math.max(24, result.config.osSize * kPx)}px` } },
      `S.O. ${fmtK(result.config.osSize)}`);

    const parts = snapshot.partitions.map((p) => {
      const box = h('div', { class: 'mem-part', style: { height: `${p.size * kPx}px` } });
      if (p.job) {
        box.append(h('div', { class: 'mem-job', style: { height: `${p.job.size * kPx}px`, background: Palette.forJob(p.job.name, jobs) } },
          `${p.job.name} · ${fmtK(p.job.size)}`));
        if (p.size > p.job.size)
          box.append(h('div', { class: 'mem-fi', style: { height: `${(p.size - p.job.size) * kPx}px` } }, `F.I. ${fmtK(p.size - p.job.size)}`));
      } else {
        box.append(h('div', { class: 'mem-free' }, 'Libre'));
      }
      return h('div', { class: 'mem-row' },
        h('div', { class: 'mem-size' }, fmtK(p.size)),
        box,
        h('div', { class: 'mem-queue' }, p.queue.length ? `Cola: ${p.queue.join(', ')}` : 'Cola vacía'));
    });

    this.container.replaceChildren(
      h('h3', {}, `Memoria en t = ${fmtT(snapshot.time)} s`),
      h('div', { class: 'mem-stack' }, h('div', { class: 'mem-row' }, h('div', { class: 'mem-size' }), os, h('div')), parts));
  }
}
