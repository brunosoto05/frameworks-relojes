export interface ClockOption {
  id: string;
  label: string;
  description: string;
  icon: string;
}

export const CLOCK_OPTIONS: ClockOption[] = [
  { id: 'analog',       label: 'Analógico Clásico',    description: 'Reloj de manecillas con diseño neón',         icon: '◷' },
  { id: 'digital',      label: 'Digital LCD',           description: 'Pantalla de 7 segmentos estilo retro',        icon: '▦' },
  { id: 'binary',       label: 'Binario',               description: 'Tiempo representado en código binario',       icon: '⬛' },
  { id: 'radar',        label: 'Radar / Sonar',         description: 'Barrido tipo radar con anillos de tiempo',    icon: '◎' },
  { id: 'sunmoon',      label: 'Sol y Luna',            description: 'Arco de día con posición del sol',            icon: '☀' },
  { id: 'wordclock',    label: 'Reloj de Palabras',     description: 'El tiempo escrito en texto iluminado',        icon: '▤' },
  { id: 'progress',     label: 'Barras de Progreso',    description: 'Barras estilo carga para h/m/s',              icon: '▬' },
  { id: 'matrix',       label: 'Cascada Matrix',        description: 'Columnas de código que revelan el tiempo',    icon: '▓' },
  { id: 'hexagonal',    label: 'Hexagonal',             description: 'Colmena de celdas que pulsan con el tiempo',  icon: '⬡' },
  { id: 'flip',         label: 'Flip Clock',            description: 'Tablero de aeropuerto con tarjetas que giran',icon: '⟰' },
  { id: 'particles',    label: 'Partículas',            description: 'Dígitos formados por partículas animadas',    icon: '·' },
  { id: 'timezone',     label: 'Multi-Zona Horaria',    description: 'Reloj mundial con múltiples ciudades',        icon: '🌐' },
];
