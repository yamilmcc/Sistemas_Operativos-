# Simulador de particiones fijas de memoria

Simulador web (HTML + CSS + JavaScript orientado a objetos) para el taller de gestión de memoria:
S.O. de 10K, particiones fijas de 4K, 10K y 16K, **una cola FCFS por partición** y asignación por
**mayor ajuste** (también incluye mejor ajuste y primer ajuste).

## Cómo usarlo
Abre `index.html` en el navegador (doble clic). No necesita servidor ni instalación.

## Estructura
```
index.html                 Página principal (solo estructura)
css/styles.css             Estilos
js/
  models/                  Job, Partition (entidades)
  policies/                AllocationPolicy (base) + WorstFit, BestFit, FirstFit + PolicyFactory
  memory/                  MemoryManager (S.O. + particiones, delega en la política)
  scheduler/               FCFSScheduler (liberar / despachar por cola)
  simulation/              Simulator, Snapshot, MemoryMetrics, SimulationResult
  ui/                      ConfigPanel, MemoryGrid, MemoryColumn, StatsPanel, Palette, dom
  app.js                   Punto de entrada que conecta todo
```
La lógica (`models`, `policies`, `memory`, `scheduler`, `simulation`) no toca el DOM; la interfaz (`ui`) solo dibuja.

## Indicadores (sobre el total: S.O. + particiones)
- **Ocupado**: S.O. + memoria de los trabajos en ejecución.
- **F.I.** (fragmentación interna): tamaño de la partición − tamaño del trabajo que la ocupa.
- **F.E.** (fragmentación externa): particiones libres donde no cabe ningún trabajo en espera.
- **Libre**: particiones libres aprovechables.
- **Tiempo de retorno** = fin − llegada. Se muestra la media. Paso de tiempo configurable (0.1 s por defecto).

## Extender
- Nueva política: crea una clase que herede de `AllocationPolicy`, impleméntale `select()` y regístrala en `PolicyFactory.all()`.
- Añade su `<script>` en `index.html` antes de `PolicyFactory.js`.
