/** Tablas de indicadores, resumen por trabajo y bitácora por segundo. */
class StatsPanel {
  constructor({ indicators, summary, timeline }) {
    this.indicators = indicators;
    this.summary = summary;
    this.timeline = timeline;
  }

  renderIndicators(result, snapshot) {
    const m = snapshot.metrics;
    const policy = PolicyFactory.create(result.config.policyKey);
    const rows = [
      ['Ocupado', m.occupied, m.pct.occupied],
      ['Libre', m.free, m.pct.free],
      ['F.I.', m.fi, m.pct.fi],
      ['F.E.', m.fe, m.pct.fe],
    ];
    this.indicators.replaceChildren(
      h('h3', {}, `Indicadores en t = ${fmtT(snapshot.time)} s`),
      h('table', { class: 'kv' },
        h('tr', {}, h('th', {}, 'Política'), h('th', {})),
        h('tr', {}, h('td', {}, 'FCFS'), h('td', {}, 'Atender a los procesos (trabajos)')),
        h('tr', {}, h('td', {}, policy.label), h('td', {}, 'Atender la asignación de memoria'))),
      h('table', { class: 'kv indicators' },
        h('tr', {}, h('th', {}, 'Indicador'), h('th', {}, 'Memoria'), h('th', {}, `% de ${fmtK(m.total)}`)),
        rows.map(([name, k, p]) => h('tr', {}, h('td', {}, name), h('td', {}, fmtK(k)), h('td', {}, fmtPct(p))))));
  }

  renderSummary(result) {
    const rows = result.rows;
    const rejected = result.rejectedJobs;
    this.summary.replaceChildren(
      h('h3', {}, 'Resultados por trabajo'),
      h('div', { class: 'scroll' },
        h('table', { class: 'data' },
          h('thead', {}, h('tr', {}, ['Trabajo', 'Memoria', 'Partición', 'Llegada', 'Inicio', 'Fin', 'Retorno', 'Espera'].map((t) => h('th', {}, t)))),
          h('tbody', {}, rows.map((r) => h('tr', {},
            h('td', {}, h('i', { class: 'dot', style: { background: Palette.forJob(r.job.name, result.jobs) } }), r.job.name),
            h('td', {}, fmtK(r.job.size)),
            h('td', {}, r.partition ? fmtK(r.partition) : 'No cabe'),
            h('td', {}, fmtT(r.job.arrival)),
            h('td', {}, fmtT(r.start)),
            h('td', {}, fmtT(r.end)),
            h('td', {}, fmtT(r.turnaround)),
            h('td', {}, fmtT(r.wait))))))),
      h('p', { class: 'avg' },
        h('strong', {}, `Tiempo de retorno medio: ${fmtT(result.averageTurnaround)} s`),
        `  ·  Espera media: ${fmtT(result.averageWait)} s  ·  Duración total: ${fmtT(result.totalTime)} s`),
      rejected.length ? h('p', { class: 'warn' }, `No caben en ninguna partición: ${rejected.map((j) => j.name).join(', ')}.`) : null);
  }

  renderTimeline(result, onPick) {
    const sizes = result.config.sizes;
    this.timeline.replaceChildren(
      h('h3', {}, 'Estado en cada paso de tiempo'),
      h('div', { class: 'scroll tall' },
        h('table', { class: 'data' },
          h('thead', {}, h('tr', {},
            h('th', {}, 't (s)'),
            sizes.map((s) => h('th', {}, `Part. ${fmtK(s)}`)),
            ['Colas', 'Ocupado', 'Libre', 'F.I.', 'F.E.'].map((t) => h('th', {}, t)))),
          h('tbody', {}, result.snapshots.map((s) => h('tr', { 'data-tick': s.tick, onClick: () => onPick(s.tick) },
            h('td', {}, fmtT(s.time)),
            s.partitions.map((p) => h('td', {}, p.job ? p.job.name : '—')),
            h('td', {}, s.partitions.flatMap((p) => p.queue).join(', ') || '—'),
            h('td', {}, `${fmtK(s.metrics.occupied)} (${fmtPct(s.metrics.pct.occupied)})`),
            h('td', {}, `${fmtK(s.metrics.free)} (${fmtPct(s.metrics.pct.free)})`),
            h('td', {}, `${fmtK(s.metrics.fi)} (${fmtPct(s.metrics.pct.fi)})`),
            h('td', {}, `${fmtK(s.metrics.fe)} (${fmtPct(s.metrics.pct.fe)})`)))))));
  }

  highlight(tick) {
    this.timeline.querySelectorAll('tr.on').forEach((r) => r.classList.remove('on'));
    const row = this.timeline.querySelector(`tr[data-tick="${tick}"]`);
    if (row) {
      row.classList.add('on');
      const box = row.closest('.scroll');
      if (box) box.scrollTop = row.offsetTop - box.clientHeight / 2;
    }
  }
}
