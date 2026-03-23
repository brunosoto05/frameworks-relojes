import { Component, Input, computed } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-analog-clock',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="analog-wrap">
      <div class="clock-label">ANALÓGICO CLÁSICO</div>
      <svg class="analog-svg" viewBox="0 0 300 300" xmlns="http://www.w3.org/2000/svg">

        <!-- Outer ring glow -->
        <circle cx="150" cy="150" r="138" fill="none" stroke="rgba(0,229,255,0.15)" stroke-width="1"/>
        <circle cx="150" cy="150" r="130" fill="#0d1117" stroke="rgba(0,229,255,0.5)" stroke-width="2"/>

        <!-- Tick marks (horas) -->
        @for (tick of hourTicks; track tick.angle) {
          <line
            [attr.x1]="tick.x1" [attr.y1]="tick.y1"
            [attr.x2]="tick.x2" [attr.y2]="tick.y2"
            stroke="#00e5ff" stroke-width="3" stroke-linecap="round"
          />
        }

        <!-- Tick marks (minutos) -->
        @for (tick of minuteTicks; track tick.angle) {
          <line
            [attr.x1]="tick.x1" [attr.y1]="tick.y1"
            [attr.x2]="tick.x2" [attr.y2]="tick.y2"
            stroke="rgba(0,229,255,0.3)" stroke-width="1" stroke-linecap="round"
          />
        }

        <!-- Hour numbers -->
        @for (num of hourNumbers; track num.n) {
          <text
            [attr.x]="num.x" [attr.y]="num.y"
            text-anchor="middle" dominant-baseline="central"
            fill="rgba(0,229,255,0.7)"
            font-family="Orbitron,monospace"
            font-size="11"
            font-weight="600"
          >{{ num.n }}</text>
        }

        <!-- Hour hand -->
        <line
          x1="150" y1="150"
          [attr.x2]="hourHand().x" [attr.y2]="hourHand().y"
          stroke="#00e5ff" stroke-width="6" stroke-linecap="round"
          filter="url(#glowCyan)"
        />

        <!-- Minute hand -->
        <line
          x1="150" y1="150"
          [attr.x2]="minuteHand().x" [attr.y2]="minuteHand().y"
          stroke="#ffffff" stroke-width="3" stroke-linecap="round"
          filter="url(#glowWhite)"
        />

        <!-- Second hand -->
        <line
          x1="150" y1="150"
          [attr.x2]="secondHand().x" [attr.y2]="secondHand().y"
          stroke="#ff00aa" stroke-width="1.5" stroke-linecap="round"
          filter="url(#glowMagenta)"
        />
        <!-- Second tail -->
        <line
          x1="150" y1="150"
          [attr.x2]="secondTail().x" [attr.y2]="secondTail().y"
          stroke="#ff00aa" stroke-width="1.5" stroke-linecap="round"
        />

        <!-- Center dot -->
        <circle cx="150" cy="150" r="6" fill="#00e5ff" filter="url(#glowCyan)"/>
        <circle cx="150" cy="150" r="2" fill="#000"/>

        <!-- Glow filters -->
        <defs>
          <filter id="glowCyan" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
          <filter id="glowMagenta" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="blur"/>
            <feFlood flood-color="#ff00aa" flood-opacity="0.8" result="color"/>
            <feComposite in="color" in2="blur" operator="in" result="glow"/>
            <feMerge><feMergeNode in="glow"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
          <filter id="glowWhite" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="2" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>
      </svg>

      <!-- Digital readout below -->
      <div class="digital-readout">
        <span class="dr-hours">{{ hours() }}</span>
        <span class="dr-sep">:</span>
        <span class="dr-minutes">{{ minutes() }}</span>
        <span class="dr-sep">:</span>
        <span class="dr-seconds">{{ seconds() }}</span>
      </div>
    </div>
  `,
  styleUrls: ['./analog-clock.component.scss']
})
export class AnalogClockComponent {
  @Input() time: Date = new Date();

  readonly cx = 150;
  readonly cy = 150;

  // Tick marks pre-computados
  hourTicks = Array.from({ length: 12 }, (_, i) => {
    const angle = (i * 30 * Math.PI) / 180;
    const r1 = 118, r2 = 128;
    return {
      angle,
      x1: this.cx + r1 * Math.sin(angle),
      y1: this.cy - r1 * Math.cos(angle),
      x2: this.cx + r2 * Math.sin(angle),
      y2: this.cy - r2 * Math.cos(angle),
    };
  });

  minuteTicks = Array.from({ length: 60 }, (_, i) => {
    if (i % 5 === 0) return null; // Skip hour positions
    const angle = (i * 6 * Math.PI) / 180;
    const r1 = 122, r2 = 128;
    return {
      angle,
      x1: this.cx + r1 * Math.sin(angle),
      y1: this.cy - r1 * Math.cos(angle),
      x2: this.cx + r2 * Math.sin(angle),
      y2: this.cy - r2 * Math.cos(angle),
    };
  }).filter(Boolean) as { angle: number; x1: number; y1: number; x2: number; y2: number }[];

  hourNumbers = Array.from({ length: 12 }, (_, i) => {
    const n = i === 0 ? 12 : i;
    const angle = (i * 30 * Math.PI) / 180;
    const r = 105;
    return {
      n,
      x: this.cx + r * Math.sin(angle),
      y: this.cy - r * Math.cos(angle)
    };
  });

  hours = computed(() => String(this.time.getHours()).padStart(2, '0'));
  minutes = computed(() => String(this.time.getMinutes()).padStart(2, '0'));
  seconds = computed(() => String(this.time.getSeconds()).padStart(2, '0'));

  hourHand = computed(() => {
    const h = this.time.getHours() % 12;
    const m = this.time.getMinutes();
    const angle = ((h + m / 60) * 30 * Math.PI) / 180;
    const r = 70;
    return { x: this.cx + r * Math.sin(angle), y: this.cy - r * Math.cos(angle) };
  });

  minuteHand = computed(() => {
    const m = this.time.getMinutes();
    const s = this.time.getSeconds();
    const angle = ((m + s / 60) * 6 * Math.PI) / 180;
    const r = 95;
    return { x: this.cx + r * Math.sin(angle), y: this.cy - r * Math.cos(angle) };
  });

  secondHand = computed(() => {
    const s = this.time.getSeconds();
    const angle = (s * 6 * Math.PI) / 180;
    const r = 110;
    return { x: this.cx + r * Math.sin(angle), y: this.cy - r * Math.cos(angle) };
  });

  secondTail = computed(() => {
    const s = this.time.getSeconds();
    const angle = (s * 6 * Math.PI) / 180;
    const r = -25;
    return { x: this.cx + r * Math.sin(angle), y: this.cy - r * Math.cos(angle) };
  });
}
