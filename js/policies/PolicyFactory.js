/** Fábrica de políticas de asignación. */
class PolicyFactory {
  static all() {
    return [new WorstFitPolicy(), new BestFitPolicy(), new FirstFitPolicy()];
  }

  static list() {
    return PolicyFactory.all().map((p) => ({ key: p.key, label: p.label }));
  }

  static create(key) {
    const policy = PolicyFactory.all().find((p) => p.key === key);
    if (!policy) throw new Error(`Política desconocida: ${key}`);
    return policy;
  }
}
