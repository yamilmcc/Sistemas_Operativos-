/** Colores por trabajo (inspirados en la hoja de cálculo del taller). */
class Palette {
  static COLORS = ['#f6b26b', '#00e600', '#00ffff', '#93c47d', '#ff0000', '#ffd966', '#b4a7d6', '#ea9999', '#6fa8dc', '#c27ba0'];
  static FREE = '#f4cccc';

  static forJob(name, jobs) {
    const i = jobs.findIndex((j) => j.name === name);
    return Palette.COLORS[(i < 0 ? 0 : i) % Palette.COLORS.length];
  }
}
