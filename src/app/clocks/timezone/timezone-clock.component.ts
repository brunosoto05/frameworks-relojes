import { Component, Input, computed } from '@angular/core';
import { CommonModule } from '@angular/common';

interface TZEntry {
  city: string;
  country: string;
  offset: number; // UTC offset in hours
  emoji: string;
}

@Component({
  selector: 'app-timezone-clock',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="tz-wrap">
      <div class="clock-label">MULTI-ZONA HORARIA — RELOJ MUNDIAL</div>

      <div class="tz-grid">
        @for (tz of zones; track tz.city) {
          <div class="tz-card" [class.local]="tz.offset === localOffset">
            <div class="tz-header">
              <span class="tz-emoji">{{ tz.emoji }}</span>
              <div class="tz-meta">
                <span class="tz-city">{{ tz.city }}</span>
                <span class="tz-country">{{ tz.country }}</span>
              </div>
              <span class="tz-offset">UTC{{ tz.offset >= 0 ? '+' : '' }}{{ tz.offset }}</span>
            </div>

            <div class="tz-time">
              <span class="tz-h">{{ getHours(tz.offset) }}</span>
              <span class="tz-sep">:</span>
              <span class="tz-m">{{ getMinutes() }}</span>
              <span class="tz-sep-s">:</span>
              <span class="tz-s">{{ getSeconds() }}</span>
            </div>

            <div class="tz-period">{{ getPeriod(tz.offset) }}</div>

            <!-- Mini analog indicator -->
            <svg class="tz-mini-clock" viewBox="0 0 50 50">
              <circle cx="25" cy="25" r="22" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="1"/>
              <line x1="25" y1="25"
                [attr.x2]="miniHand(tz.offset, 'h').x"
                [attr.y2]="miniHand(tz.offset, 'h').y"
                stroke="#00e5ff" stroke-width="2.5" stroke-linecap="round"/>
              <line x1="25" y1="25"
                [attr.x2]="miniHand(tz.offset, 'm').x"
                [attr.y2]="miniHand(tz.offset, 'm').y"
                stroke="white" stroke-width="1.5" stroke-linecap="round"/>
              <line x1="25" y1="25"
                [attr.x2]="miniHand(tz.offset, 's').x"
                [attr.y2]="miniHand(tz.offset, 's').y"
                stroke="#ff00aa" stroke-width="1" stroke-linecap="round"/>
              <circle cx="25" cy="25" r="2" fill="#00e5ff"/>
            </svg>

            @if (tz.offset === localOffset) {
              <div class="local-badge">LOCAL</div>
            }
          </div>
        }
      </div>
    </div>
  `,
  styleUrls: ['./timezone-clock.component.scss']
})
export class TimezoneClockComponent {
  @Input() time: Date = new Date();

  localOffset = -new Date().getTimezoneOffset() / 60;

  zones: TZEntry[] = [
    { city: 'Los Ángeles', country: 'USA',        offset: -8,  emoji: '🌉' },
    { city: 'Ciudad de México', country: 'México', offset: -6,  emoji: '🌮' },
    { city: 'Nueva York',  country: 'USA',         offset: -5,  emoji: '🗽' },
    { city: 'São Paulo',   country: 'Brasil',      offset: -3,  emoji: '🇧🇷' },
    { city: 'Londres',     country: 'Reino Unido', offset: 0,   emoji: '🎡' },
    { city: 'París',       country: 'Francia',     offset: 1,   emoji: '🗼' },
    { city: 'Moscú',       country: 'Rusia',       offset: 3,   emoji: '🏛️' },
    { city: 'Dubái',       country: 'EAU',         offset: 4,   emoji: '🏙️' },
    { city: 'Tokio',       country: 'Japón',       offset: 9,   emoji: '⛩️' },
    { city: 'Sídney',      country: 'Australia',   offset: 10,  emoji: '🦘' },
    { city: 'Auckland',    country: 'Nueva Zelanda', offset: 12, emoji: '🥝' },
    { city: 'Honolulú',    country: 'USA (Hawái)', offset: -10, emoji: '🌺' },
  ];

  private utcMs = computed(() => {
    const utcOffset = this.time.getTimezoneOffset() * 60 * 1000;
    return this.time.getTime() + utcOffset;
  });

  private dateFor(offset: number): Date {
    return new Date(this.utcMs() + offset * 3600 * 1000);
  }

  getHours(offset: number): string   { return String(this.dateFor(offset).getHours()).padStart(2,'0'); }
  getMinutes(): string { return String(this.time.getMinutes()).padStart(2,'0'); }
  getSeconds(): string { return String(this.time.getSeconds()).padStart(2,'0'); }

  getPeriod(offset: number): string {
    const h = this.dateFor(offset).getHours();
    if (h < 6)  return '🌙 madrugada';
    if (h < 12) return '🌅 mañana';
    if (h < 18) return '☀️ tarde';
    if (h < 21) return '🌇 noche';
    return '🌙 noche';
  }

  miniHand(offset: number, type: 'h' | 'm' | 's'): { x: number; y: number } {
    const d = this.dateFor(offset);
    const cx = 25, cy = 25;
    let angle = 0, r = 0;
    if (type === 'h') {
      angle = ((d.getHours() % 12 + d.getMinutes() / 60) * 30 * Math.PI) / 180;
      r = 12;
    } else if (type === 'm') {
      angle = ((d.getMinutes() + d.getSeconds() / 60) * 6 * Math.PI) / 180;
      r = 17;
    } else {
      angle = (this.time.getSeconds() * 6 * Math.PI) / 180;
      r = 20;
    }
    return {
      x: cx + r * Math.sin(angle),
      y: cy - r * Math.cos(angle)
    };
  }
}
