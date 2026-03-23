# ⧖ TimeViz — Visualizador del Tiempo

Proyecto Angular para la materia **Manejo de Frameworks**.  
Desarrollado con Angular 17 (standalone components, signals, control flow `@if/@for/@switch`).

---

## 🚀 Instalación y ejecución

```bash
# 1. Instalar dependencias
npm install

# 2. Ejecutar en modo desarrollo
ng serve

# 3. Abrir en el navegador
# http://localhost:4200
```

---

## ✅ Cumplimiento de requisitos

### 1. 12 visualizadores de tiempo (10+ requeridos)

| # | ID | Nombre | H/M/S |
|---|-----|--------|-------|
| 1 | `analog` | Analógico Clásico | Manecillas hora/minuto/segundo con SVG dinámico |
| 2 | `digital` | Digital LCD | 7 segmentos custom (lógica propia, sin librería) |
| 3 | `binary` | Binario BCD | LEDs en matriz 4×6 representando H/M/S en binario |
| 4 | `radar` | Radar / Sonar | 3 arcos concéntricos: exterior=seg, medio=min, interior=hrs |
| 5 | `sunmoon` | Sol y Luna | Posición del sol en arco de 6am-8pm; luna en nocturno |
| 6 | `wordclock` | Reloj de Palabras | Texto español iluminado: "ES LA UNA Y CUARTO…" |
| 7 | `progress` | Barras de Progreso | 3 barras estilo loading: hrs/min/seg + barra del día |
| 8 | `matrix` | Cascada Matrix | Caracteres ASCII/Katakana cayendo, tiempo superpuesto |
| 9 | `hexagonal` | Hexagonal | Colmena SVG: celdas activas = valor de hrs/min/seg |
| 10 | `flip` | Flip Clock | Tarjetas animadas estilo tablero de aeropuerto |
| 11 | `particles` | Partículas | Canvas API: partículas que forman los dígitos del tiempo |
| 12 | `timezone` | Multi-Zona Horaria | 12 ciudades del mundo con mini-reloj analógico por zona |

### 2. Tiempo inicial = actual, alterable con slider

- `TimeService` (`src/app/services/time.service.ts`) mantiene la hora actual con `setInterval`.
- El slider en el dashboard permite un offset de **-720 a +720 minutos** (±12 horas).
- `setOffset(seconds)` aplica el desplazamiento inmediatamente sin detener el reloj.

### 3. Cambio de visualizador con dropdown

- Dropdown `<select>` en la barra de controles del dashboard.
- Lista generada desde `CLOCK_OPTIONS` (`src/app/clocks/clock.models.ts`).
- El template usa `@switch` / `@case` de Angular 17 para renderizar el componente correcto.

### 4. Login y Registro

- `AuthService` (`src/app/services/auth.service.ts`) gestiona usuarios en `localStorage`.
- Rutas `/login` y `/register` con formularios completos.
- Validaciones: email único, username único, mínimo 6 caracteres, contraseñas que coincidan.
- La ruta `/dashboard` está protegida con `authGuard` (`src/app/guards/auth.guard.ts`).
- Redirige a `/login` si no hay sesión activa.

### 5. Sin librerías externas de reloj

- Toda la lógica de renderizado de tiempo está escrita a mano.
- Segmentos del LCD: array de booleanos `SEGMENTS[digit][segment]` — implementación propia.
- Reloj de partículas: Canvas API pura con física de spring.
- SVG generado programáticamente con cálculos trigonométricos.

### 6. Variables extras

- **Fecha completa**: día, mes, año mostrados en flip clock y digital.
- **Zonas horarias**: 12 ciudades del mundo.
- **Progreso del día**: porcentaje del día transcurrido.
- **Indicador AM/PM** y periodo del día (mañana/tarde/noche).

---

## 🏗️ Estructura del proyecto

```
src/app/
├── services/
│   ├── auth.service.ts       ← Autenticación con localStorage
│   └── time.service.ts       ← Reloj reactivo con offset
├── guards/
│   └── auth.guard.ts         ← Protege la ruta /dashboard
├── auth/
│   ├── login/                ← Pantalla de login
│   └── register/             ← Pantalla de registro
└── clocks/
    ├── clock.models.ts       ← Lista de visualizadores
    ├── dashboard/            ← Layout principal
    ├── analog/               ← Reloj 1
    ├── digital/              ← Reloj 2
    ├── binary/               ← Reloj 3
    ├── radar/                ← Reloj 4
    ├── sunmoon/              ← Reloj 5
    ├── wordclock/            ← Reloj 6
    ├── progress/             ← Reloj 7
    ├── matrix/               ← Reloj 8
    ├── hex/                  ← Reloj 9
    ├── flip/                 ← Reloj 10
    ├── particles/            ← Reloj 11
    └── timezone/             ← Reloj 12
```

---

## 🔑 Características técnicas de Angular usadas

| Feature | Uso |
|---------|-----|
| Standalone Components | Todos los componentes usan `standalone: true` |
| Signals | `signal()`, `computed()` para estado reactivo |
| New Control Flow | `@if`, `@for`, `@switch`, `@case` (Angular 17) |
| Lazy Loading | Rutas con `loadComponent()` |
| Route Guards | `authGuard` con `CanActivateFn` |
| Angular Animations | `@flipAnim` en flip clock |
| `FormsModule` | `[(ngModel)]` en formularios de auth |
| `ViewChild` | Canvas del reloj de partículas |
| `OnChanges` | Actualización de partículas al cambiar el tiempo |

---

## 👤 Uso

1. Navega a `http://localhost:4200` → redirige a `/dashboard` → redirige a `/login`
2. Crea una cuenta en `/register`
3. Inicia sesión con tu correo y contraseña
4. Selecciona cualquiera de los 12 visualizadores en el dropdown
5. Usa el slider para adelantar o atrasar el tiempo hasta ±12 horas
6. Haz clic en ↺ para resetear al tiempo actual

---

## 📦 Tecnologías

- **Angular 17** — Framework principal
- **TypeScript 5.2** — Lenguaje
- **SCSS** — Estilos
- **Google Fonts** — Orbitron, Space Mono, Bebas Neue
- **Canvas API** — Reloj de partículas (nativo del navegador)
- **SVG** — Relojes analógico, radar, hex, sol/luna

> ⚠️ No se utilizaron librerías externas de componentes de reloj. Toda la lógica visual fue implementada desde cero.
