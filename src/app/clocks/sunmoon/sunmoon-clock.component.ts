import { Component, Input, computed } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-sunmoon-clock',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="sunmoon-wrap">
      <div class="clock-label">SOL Y LUNA — ARCO DIURNO</div>

      <svg class="sm-svg" viewBox="0 0 440 260" xmlns="http://www.w3.org/2000/svg">

        <!-- Sky gradient -->
        <defs>
          <linearGradient id="skyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" [attr.stop-color]="skyTop()"/>
            <stop offset="100%" [attr.stop-color]="skyBottom()"/>
          </linearGradient>
          <filter id="sunGlow">
            <feGaussianBlur stdDeviation="8" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
          <filter id="moonGlow">
            <feGaussianBlur stdDeviation="5" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>

        <rect x="0" y="0" width="440" height="260" fill="url(#skyGrad)" rx="12"/>

        <!-- Horizon line -->
        <line x1="20" y1="210" x2="420" y2="210"
          stroke="rgba(255,255,255,0.15)" stroke-width="1" stroke-dasharray="4 6"/>

        <!-- Stars (visible at night) -->
        @for (star of stars; track star.id) {
          <circle [attr.cx]="star.x" [attr.cy]="star.y" [attr.r]="star.r"
            fill="white" [attr.opacity]="starOpacity()"/>
        }

        <!-- Arc path -->
        <path d="M 40 210 A 180 180 0 0 1 400 210"
          fill="none" stroke="rgba(255,255,255,0.1)" stroke-width="1" stroke-dasharray="3 5"/>

        <!-- Sun/Moon body -->
        @if (isDay()) {
          <!-- Sun rays -->
          @for (ray of sunRays; track ray.angle) {
            <line
              [attr.x1]="ray.x1" [attr.y1]="ray.y1"
              [attr.x2]="ray.x2" [attr.y2]="ray.y2"
              stroke="#ffd700" stroke-width="2" stroke-linecap="round"
              [attr.opacity]="0.6 + 0.4 * dayProgress()"
              filter="url(#sunGlow)"
            />
          }
          <!-- Sun circle -->
          <circle [attr.cx]="bodyPos().x" [attr.cy]="bodyPos().y"
            r="22" fill="#ffd700" filter="url(#sunGlow)"/>
          <circle [attr.cx]="bodyPos().x" [attr.cy]="bodyPos().y"
            r="16" fill="#ffe066"/>
        } @else {
          <!-- Moon crescent -->
          <circle [attr.cx]="bodyPos().x" [attr.cy]="bodyPos().y"
            r="18" fill="#ccd6f6" filter="url(#moonGlow)"/>
          <circle [attr.cx]="bodyPos().x + 8" [attr.cy]="bodyPos().y - 4"
            r="14" fill="#0d1117"/>
          <!-- Moon craters -->
          <circle [attr.cx]="bodyPos().x - 4" [attr.cy]="bodyPos().y + 3" r="2" fill="rgba(0,0,0,0.2)"/>
          <circle [attr.cx]="bodyPos().x - 8" [attr.cy]="bodyPos().y - 5" r="1.5" fill="rgba(0,0,0,0.15)"/>
        }

        <!-- Labels -->
        <text x="30" y="228" fill="rgba(255,255,255,0.4)" font-size="9"
          font-family="Space Mono,monospace">{{ sunriseLabel() }}</text>
        <text x="390" y="228" fill="rgba(255,255,255,0.4)" font-size="9"
          text-anchor="end" font-family="Space Mono,monospace">{{ sunsetLabel() }}</text>

        <!-- Progress arc fill -->
        <path [attr.d]="progressArc()" fill="none"
          [attr.stroke]="isDay() ? 'rgba(255,215,0,0.3)' : 'rgba(200,210,255,0.2)'"
          stroke-width="2"/>

      </svg>

      <!-- Time display -->
      <div class="sm-info">
        <div class="sm-time">
          <span [class]="isDay() ? 'sun-color' : 'moon-color'">
            {{ isDay() ? '☀' : '☾' }}
          </span>
          <span class="sm-hms">{{ hms() }}</span>
        </div>
        <div class="sm-progress">
          <div class="sp-bar">
            <div class="sp-fill" [style.width.%]="dayProgressPct()"
              [class.day]="isDay()" [class.night]="!isDay()">
            </div>
          </div>
          <span class="sp-label">{{ dayProgressPct().toFixed(1) }}% del {{ isDay() ? 'día' : 'noche' }}</span>
        </div>
      </div>
    </div>
  `,
  styleUrls: ['./sunmoon-clock.component.scss']
})
export class SunMoonClockComponent {
  @Input() time: Date = new Date();

  // Random stars (pre-computed)
  stars = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    x: 20 + Math.random() * 400,
    y: 10 + Math.random() * 160,
    r: 0.5 + Math.random() * 1.5
  }));

  // Sun rays (pre-computed relative to center, offset applied in template)
  get sunRays() {
    const cx = this.bodyPos().x;
    const cy = this.bodyPos().y;
    return Array.from({ length: 8 }, (_, i) => {
      const angle = (i * 45 * Math.PI) / 180;
      const r1 = 26, r2 = 36;
      return {
        angle,
        x1: cx + r1 * Math.cos(angle),
        y1: cy + r1 * Math.sin(angle),
        x2: cx + r2 * Math.cos(angle),
        y2: cy + r2 * Math.sin(angle),
      };
    });
  }

  hms = computed(() => {
    const h = String(this.time.getHours()).padStart(2,'0');
    const m = String(this.time.getMinutes()).padStart(2,'0');
    const s = String(this.time.getSeconds()).padStart(2,'0');
    return `${h}:${m}:${s}`;
  });

  isDay = computed(() => {
    const h = this.time.getHours();
    return h >= 6 && h < 20;
  });

  // Day progress 0-1 within 6am-8pm window, night progress within 8pm-6am
  dayProgress = computed(() => {
    const totalSeconds = this.time.getHours() * 3600 + this.time.getMinutes() * 60 + this.time.getSeconds();
    if (this.isDay()) {
      return (totalSeconds - 6 * 3600) / (14 * 3600);
    } else {
      // Night: 20:00 to 06:00 (next day) = 10 hours
      const nightStart = 20 * 3600;
      const nightEnd = 30 * 3600; // 06:00 next day
      const normalized = totalSeconds >= nightStart ? totalSeconds - nightStart : totalSeconds + (24 - 20) * 3600;
      return normalized / (10 * 3600);
    }
  });

  dayProgressPct = computed(() => Math.min(100, Math.max(0, this.dayProgress() * 100)));

  bodyPos = computed(() => {
    const t = Math.min(1, Math.max(0, this.dayProgress()));
    // Arc from (40, 210) to (400, 210) passing through (220, 30)
    const angle = Math.PI * t; // 0 to PI
    const rx = 180, ry = 180;
    const cx = 220, cy = 210;
    return {
      x: cx + rx * Math.cos(Math.PI - angle),
      y: cy - ry * Math.sin(angle)
    };
  });

  skyTop = computed(() => {
    const h = this.time.getHours();
    if (h >= 6 && h < 8)   return '#ff8c42'; // sunrise
    if (h >= 8 && h < 17)  return '#1a3a6b'; // day
    if (h >= 17 && h < 20) return '#b5451b'; // sunset
    return '#04060f'; // night
  });

  skyBottom = computed(() => {
    const h = this.time.getHours();
    if (h >= 6 && h < 8)   return '#ffd700';
    if (h >= 8 && h < 17)  return '#2d6abf';
    if (h >= 17 && h < 20) return '#ff6b35';
    return '#0d1117';
  });

  starOpacity = computed(() => {
    const h = this.time.getHours();
    if (h >= 8 && h < 17) return 0;
    if (h >= 6 && h < 8)  return (8 - h) / 2;
    if (h >= 17 && h < 20) return (h - 17) / 3;
    return 0.8;
  });

  sunriseLabel = computed(() => '06:00');
  sunsetLabel  = computed(() => '20:00');

  progressArc = computed(() => {
    const t = this.dayProgress();
    const angle = Math.PI * Math.min(1, Math.max(0, t));
    const rx = 180, ry = 180, cx = 220, cy = 210;
    const startX = cx - rx;
    const endX = cx + rx * Math.cos(Math.PI - angle);
    const endY = cy - ry * Math.sin(angle);
    const largeArc = angle > Math.PI / 2 ? 1 : 0;
    return `M ${startX} ${cy} A ${rx} ${ry} 0 ${largeArc} 1 ${endX} ${endY}`;
  });
}
