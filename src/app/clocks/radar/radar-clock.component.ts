import { Component, Input, computed } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-radar-clock',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="radar-wrap">
      <div class="clock-label">RADAR — SONAR TEMPORAL</div>
      <svg class="radar-svg" viewBox="0 0 320 320" xmlns="http://www.w3.org/2000/svg">

        <!-- Background rings -->
        @for (r of rings; track r) {
          <circle cx="160" cy="160" [attr.r]="r" fill="none"
            stroke="rgba(0,255,136,0.12)" stroke-width="1"/>
        }

        <!-- Cross hairs -->
        <line x1="160" y1="20" x2="160" y2="300" stroke="rgba(0,255,136,0.1)" stroke-width="1"/>
        <line x1="20" y1="160" x2="300" y2="160" stroke="rgba(0,255,136,0.1)" stroke-width="1"/>

        <!-- Seconds sweep (full circle) -->
        <path [attr.d]="secondsArc()" fill="none" stroke="#00ff88" stroke-width="3"
          stroke-linecap="round" filter="url(#radarGlow)"/>
        <!-- Seconds dot -->
        <circle [attr.cx]="secondDot().x" [attr.cy]="secondDot().y"
          r="5" fill="#00ff88" filter="url(#radarGlow)"/>

        <!-- Minutes ring -->
        <path [attr.d]="minutesArc()" fill="none" stroke="rgba(0,229,255,0.8)" stroke-width="2.5"
          stroke-linecap="round"/>
        <circle [attr.cx]="minuteDot().x" [attr.cy]="minuteDot().y"
          r="4" fill="#00e5ff" filter="url(#radarGlow)"/>

        <!-- Hours ring -->
        <path [attr.d]="hoursArc()" fill="none" stroke="rgba(255,215,0,0.8)" stroke-width="4"
          stroke-linecap="round"/>
        <circle [attr.cx]="hourDot().x" [attr.cy]="hourDot().y"
          r="6" fill="#ffd700" filter="url(#radarGlow)"/>

        <!-- Sweep trail (sector fill) -->
        <path [attr.d]="sweepSector()" fill="url(#sweepGrad)" opacity="0.3"/>

        <!-- Center -->
        <circle cx="160" cy="160" r="6" fill="#00ff88" filter="url(#radarGlow)"/>
        <circle cx="160" cy="160" r="2" fill="#000"/>

        <!-- Ring labels -->
        <text x="165" y="85" fill="rgba(0,255,136,0.4)" font-size="7"
          font-family="Space Mono,monospace">HRS</text>
        <text x="165" y="118" fill="rgba(0,229,255,0.4)" font-size="7"
          font-family="Space Mono,monospace">MIN</text>
        <text x="165" y="150" fill="rgba(0,255,136,0.4)" font-size="7"
          font-family="Space Mono,monospace">SEG</text>

        <defs>
          <filter id="radarGlow" x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="4" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
          <radialGradient id="sweepGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#00ff88" stop-opacity="0.6"/>
            <stop offset="100%" stop-color="#00ff88" stop-opacity="0"/>
          </radialGradient>
        </defs>
      </svg>

      <div class="radar-readout">
        <div class="rr-item">
          <span class="rr-val" style="color:var(--accent-gold)">{{ h() }}</span>
          <span class="rr-lbl">HRS</span>
        </div>
        <div class="rr-sep">:</div>
        <div class="rr-item">
          <span class="rr-val" style="color:var(--accent-cyan)">{{ m() }}</span>
          <span class="rr-lbl">MIN</span>
        </div>
        <div class="rr-sep">:</div>
        <div class="rr-item">
          <span class="rr-val" style="color:var(--accent-green)">{{ s() }}</span>
          <span class="rr-lbl">SEG</span>
        </div>
      </div>
    </div>
  `,
  styleUrls: ['./radar-clock.component.scss']
})
export class RadarClockComponent {
  @Input() time: Date = new Date();

  readonly cx = 160;
  readonly cy = 160;
  readonly rH = 78;   // hours ring radius
  readonly rM = 110;  // minutes ring radius
  readonly rS = 140;  // seconds ring radius

  rings = [this.rH, this.rM, this.rS];

  h = computed(() => String(this.time.getHours()).padStart(2, '0'));
  m = computed(() => String(this.time.getMinutes()).padStart(2, '0'));
  s = computed(() => String(this.time.getSeconds()).padStart(2, '0'));

  private angleFor(val: number, max: number): number {
    return (val / max) * 2 * Math.PI - Math.PI / 2;
  }

  private polarToCart(r: number, angle: number): { x: number; y: number } {
    return {
      x: this.cx + r * Math.cos(angle),
      y: this.cy + r * Math.sin(angle)
    };
  }

  private arcPath(r: number, endAngle: number): string {
    const start = this.polarToCart(r, -Math.PI / 2);
    const end = this.polarToCart(r, endAngle);
    const largeArc = endAngle - (-Math.PI / 2) > Math.PI ? 1 : 0;
    return `M ${start.x} ${start.y} A ${r} ${r} 0 ${largeArc} 1 ${end.x} ${end.y}`;
  }

  secondsArc = computed(() => {
    const angle = this.angleFor(this.time.getSeconds(), 60);
    return this.arcPath(this.rS, angle);
  });

  minutesArc = computed(() => {
    const val = this.time.getMinutes() + this.time.getSeconds() / 60;
    const angle = this.angleFor(val, 60);
    return this.arcPath(this.rM, angle);
  });

  hoursArc = computed(() => {
    const val = (this.time.getHours() % 12) + this.time.getMinutes() / 60;
    const angle = this.angleFor(val, 12);
    return this.arcPath(this.rH, angle);
  });

  secondDot = computed(() => {
    const angle = this.angleFor(this.time.getSeconds(), 60);
    return this.polarToCart(this.rS, angle);
  });

  minuteDot = computed(() => {
    const val = this.time.getMinutes() + this.time.getSeconds() / 60;
    return this.polarToCart(this.rM, this.angleFor(val, 60));
  });

  hourDot = computed(() => {
    const val = (this.time.getHours() % 12) + this.time.getMinutes() / 60;
    return this.polarToCart(this.rH, this.angleFor(val, 12));
  });

  sweepSector = computed(() => {
    const s = this.time.getSeconds();
    const angle = this.angleFor(s, 60);
    const p1 = this.polarToCart(this.rS, angle - 0.5);
    const p2 = this.polarToCart(this.rS, angle);
    return `M ${this.cx} ${this.cy} L ${p1.x} ${p1.y} A ${this.rS} ${this.rS} 0 0 1 ${p2.x} ${p2.y} Z`;
  });
}
