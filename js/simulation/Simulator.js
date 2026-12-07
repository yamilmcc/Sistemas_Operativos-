/**
 * Motor de la simulación: avanza tick a tick, admite trabajos,
 * los asigna a particiones y registra el estado de la memoria.
 */
class Simulator {
  /**
   * @param {{osSize:number, sizes:number[], policyKey:string, step:number, jobs:object[]}} config
   */
  constructor(config) {
    this.config = config;
    this.step = config.step;
    this.jobs = config.jobs.map((j) => new Job(j));
    this.manager = new MemoryManager(config.osSize, config.sizes, PolicyFactory.create(config.policyKey));
    this.scheduler = new FCFSScheduler();
  }

  run() {
    const { step, manager, scheduler } = this;
    this.jobs.forEach((j) => j.prepare(step));

    const pending = [...this.jobs].sort((a, b) => a.arrivalTick - b.arrivalTick);
    const snapshots = [];
    const MAX_TICKS = 100000;
    let tick = 0;

    while (tick < MAX_TICKS) {
      scheduler.release(manager, tick);

      while (pending.length && pending[0].arrivalTick <= tick) {
        const job = pending.shift();
        if (!manager.admit(job)) job.rejected = true;
      }

      scheduler.dispatch(manager, tick);

      if (pending.length === 0 && manager.isIdle) break;

      snapshots.push(Snapshot.capture(tick, step, manager));
      tick++;
    }

    return new SimulationResult(this.config, this.jobs, snapshots, step);
  }
}
