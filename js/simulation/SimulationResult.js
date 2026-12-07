/** Resultado de una simulación: trabajos, estados por tick y promedios. */
class SimulationResult {
  constructor(config, jobs, snapshots, step) {
    this.config = config;
    this.jobs = jobs;
    this.snapshots = snapshots;
    this.step = step;
  }

  static round(v) {
    return Math.round(v * 1000) / 1000;
  }

  get finishedJobs() {
    return this.jobs.filter((j) => j.hasStarted);
  }

  get rejectedJobs() {
    return this.jobs.filter((j) => j.rejected);
  }

  /** Detalle por trabajo con tiempos en segundos. */
  get rows() {
    const r = SimulationResult.round;
    return this.jobs.map((j) => {
      if (!j.hasStarted) return { job: j, partition: null, start: null, end: null, turnaround: null, wait: null };
      const start = r(j.startTick * this.step);
      const end = r(j.endTick * this.step);
      return {
        job: j,
        partition: this.config.sizes[j.partitionIndex],
        start,
        end,
        turnaround: r(end - j.arrival),
        wait: r(start - j.arrival),
      };
    });
  }

  get averageTurnaround() {
    const done = this.rows.filter((x) => x.turnaround !== null);
    return done.length ? SimulationResult.round(done.reduce((s, x) => s + x.turnaround, 0) / done.length) : 0;
  }

  get averageWait() {
    const done = this.rows.filter((x) => x.wait !== null);
    return done.length ? SimulationResult.round(done.reduce((s, x) => s + x.wait, 0) / done.length) : 0;
  }

  get totalTime() {
    return SimulationResult.round(this.snapshots.length * this.step);
  }
}
