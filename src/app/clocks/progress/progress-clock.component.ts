import { Component, Input, computed } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-progress-clock',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="prog-wrap">
      <div class="clock-label">BARRAS DE PROGRESO</div>

      <div class="prog-card">

        <!-- Hours bar -->
        <div class="prog-row">
          <div class="prog-meta">
            <span class="prog-name">HORAS</span>
            <span class="prog-val" style="color:var(--accent-cyan)">{{ h() }}</span>
          </div>
          <div class="prog-track">
            <div class="prog-fill fill-h" [style.width]="hPct() + '%'">
              <span class="prog-glow"></span>
            </div>
            <div class="prog-markers">
              @for (m of [0,6,12,18]; track m) {
                <div class="marker" [style.left]="(m/24*100) + '%'">
                  <span>{{ m }}h</span>
                </div>
              }
            </div>
          </div>
          <span class="prog-pct">{{ hPct().toFixed(1) }}%</span>
        </div>

        <!-- Minutes bar -->
        <div class="prog-row">
          <div class="prog-meta">
            <span class="prog-name">MINUTOS</span>
            <span class="prog-val" style="color:var(--accent-green)">{{ m() }}</span>
          </div>
          <div class="prog-track">
            <div class="prog-fill fill-m" [style.width]="mPct() + '%'">
              <span class="prog-glow"></span>
            </div>
            <div class="prog-markers">
              @for (tick of [0,15,30,45]; track tick) {
                <div class="marker" [style.left]="(tick/60*100) + '%'">
                  <span>{{ tick }}m</span>
                </div>
              }
            </div>
          </div>
          <span class="prog-pct">{{ mPct().toFixed(1) }}%</span>
        </div>

        <!-- Seconds bar -->
        <div class="prog-row">
          <div class="prog-meta">
            <span class="prog-name">SEGUNDOS</span>
            <span class="prog-val" style="color:var(--accent-magenta)">{{ s() }}</span>
          </div>
          <div class="prog-track">
            <div class="prog-fill fill-s" [style.width]="sPct() + '%'">
              <span class="prog-glow"></span>
            </div>
            <div class="prog-markers">
              @for (tick of [0,15,30,45]; track tick) {
                <div class="marker" [style.left]="(tick/60*100) + '%'">
                  <span>{{ tick }}s</span>
                </div>
              }
            </div>
          </div>
          <span class="prog-pct">{{ sPct().toFixed(1) }}%</span>
        </div>

        <!-- Day progress -->
        <div class="prog-row day-row">
          <div class="prog-meta">
            <span class="prog-name">DÍA</span>
            <span class="prog-val" style="color:var(--accent-gold)">{{ dayPct().toFixed(2) }}%</span>
          </div>
          <div class="prog-track">
            <div class="prog-fill fill-day" [style.width]="dayPct() + '%'"></div>
          </div>
          <span class="prog-pct">del día</span>
        </div>

      </div>

      <!-- Digital clock -->
      <div class="prog-digital">
        <span class="pd-h">{{ h() }}</span>
        <span class="pd-sep">:</span>
        <span class="pd-m">{{ m() }}</span>
        <span class="pd-sep">:</span>
        <span class="pd-s">{{ s() }}</span>
        <span class="pd-date">{{ dateStr() }}</span>
      </div>
    </div>
  `,
  styleUrls: ['./progress-clock.component.scss']
})
export class ProgressClockComponent {
  @Input() time: Date = new Date();

  h = computed(() => String(this.time.getHours()).padStart(2,'0'));
  m = computed(() => String(this.time.getMinutes()).padStart(2,'0'));
  s = computed(() => String(this.time.getSeconds()).padStart(2,'0'));

  hPct = computed(() => (this.time.getHours() / 24) * 100);
  mPct = computed(() => (this.time.getMinutes() / 60) * 100);
  sPct = computed(() => (this.time.getSeconds() / 60) * 100);

  dayPct = computed(() => {
    const total = this.time.getHours() * 3600 + this.time.getMinutes() * 60 + this.time.getSeconds();
    return (total / 86400) * 100;
  });

  dateStr = computed(() => {
    return this.time.toLocaleDateString('es', { day: '2-digit', month: 'short', year: 'numeric' });
  });
}
