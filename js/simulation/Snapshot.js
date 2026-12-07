/** Fotografía del estado de la memoria durante un tick. */
class Snapshot {
  constructor(tick, time, partitions, metrics) {
    this.tick = tick;
    this.time = time;
    this.partitions = partitions; // [{index,size,job:{name,size}|null,queue:[nombres]}]
    this.metrics = metrics;
  }

  static capture(tick, step, manager) {
    const partitions = manager.partitions.map((p) => ({
      index: p.index,
      size: p.size,
      job: p.current ? { name: p.current.name, size: p.current.size } : null,
      queue: p.queue.map((j) => j.name),
    }));
    return new Snapshot(tick, Math.round(tick * step * 1000) / 1000, partitions, MemoryMetrics.compute(manager));
  }
}
