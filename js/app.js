/** Punto de entrada: conecta el panel de configuración, el simulador y las vistas. */
class App {
  constructor() {
    const $ = (id) => document.getElementById(id);
    this.config = new ConfigPanel($('config'));
    this.grid = new MemoryGrid($('grid'), (t) => this.select(t));
    this.column = new MemoryColumn($('column'));
    this.stats = new StatsPanel({ indicators: $('indicators'), summary: $('summary'), timeline: $('timeline') });
    this.error = $('error');
    this.results = $('results');
    this.slider = $('slider');
    this.playBtn = $('play');
    this.timeLabel = $('time-label');
    this.result = null;
    this.tick = 0;
    this.timer = null;

    $('simulate').addEventListener('click', () => this.run());
    $('reset').addEventListener('click', () => { this.config.loadExample(); this.run(); });
    this.slider.addEventListener('input', () => this.select(Number(this.slider.value)));
    this.playBtn.addEventListener('click', () => this.togglePlay());
    this.run();
  }

  run() {
    this.stop();
    try {
      this.result = new Simulator(this.config.read()).run();
    } catch (e) {
      this.error.textContent = e.message;
      this.error.hidden = false;
      this.results.hidden = true;
      return;
    }
    this.error.hidden = true;
    this.results.hidden = false;
    this.grid.render(this.result);
    this.stats.renderSummary(this.result);
    this.stats.renderTimeline(this.result, (t) => this.select(t));
    this.slider.max = Math.max(0, this.result.snapshots.length - 1);
    this.select(0);
  }

  select(tick) {
    const snap = this.result.snapshots[tick];
    if (!snap) return;
    this.tick = tick;
    this.slider.value = tick;
    this.timeLabel.textContent = `t = ${fmtT(snap.time)} s`;
    this.grid.select(tick);
    this.column.render(this.result, snap);
    this.stats.renderIndicators(this.result, snap);
    this.stats.highlight(tick);
  }

  togglePlay() {
    if (this.timer) return this.stop();
    if (this.tick >= this.result.snapshots.length - 1) this.select(0);
    this.playBtn.textContent = 'Pausar';
    this.timer = setInterval(() => {
      if (this.tick >= this.result.snapshots.length - 1) return this.stop();
      this.select(this.tick + 1);
    }, 500);
  }

  stop() {
    clearInterval(this.timer);
    this.timer = null;
    this.playBtn.textContent = 'Reproducir';
  }
}

document.addEventListener('DOMContentLoaded', () => new App());
