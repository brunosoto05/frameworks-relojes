import { Component, Input, computed, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { trigger, state, style, transition, animate } from '@angular/animations';

@Component({
  selector: 'app-flip-clock',
  standalone: true,
  imports: [CommonModule],
  animations: [
    trigger('flipAnim', [
      transition(':increment', [
        style({ transform: 'rotateX(0deg)' }),
        animate('300ms ease-in', style({ transform: 'rotateX(-90deg)' })),
      ]),
    ])
  ],
  template: `
    <div class="flip-wrap">
      <div class="clock-label">FLIP CLOCK — TABLERO DE AEROPUERTO</div>

      <div class="flip-board">
        <!-- Hours -->
        <div class="flip-group">
          <div class="flip-label">HRS</div>
          <div class="flip-digits">
            <div class="flip-card" [@flipAnim]="h1()">
              <div class="card-top">{{ h1() }}</div>
              <div class="card-bottom">{{ h1() }}</div>
              <div class="card-fold"></div>
            </div>
            <div class="flip-card" [@flipAnim]="h2()">
              <div class="card-top">{{ h2() }}</div>
              <div class="card-bottom">{{ h2() }}</div>
              <div class="card-fold"></div>
            </div>
          </div>
        </div>

        <div class="flip-sep">
          <span class="dot"></span>
          <span class="dot"></span>
        </div>

        <!-- Minutes -->
        <div class="flip-group">
          <div class="flip-label">MIN</div>
          <div class="flip-digits">
            <div class="flip-card" [@flipAnim]="m1()">
              <div class="card-top">{{ m1() }}</div>
              <div class="card-bottom">{{ m1() }}</div>
              <div class="card-fold"></div>
            </div>
            <div class="flip-card" [@flipAnim]="m2()">
              <div class="card-top">{{ m2() }}</div>
              <div class="card-bottom">{{ m2() }}</div>
              <div class="card-fold"></div>
            </div>
          </div>
        </div>

        <div class="flip-sep">
          <span class="dot"></span>
          <span class="dot"></span>
        </div>

        <!-- Seconds -->
        <div class="flip-group">
          <div class="flip-label">SEG</div>
          <div class="flip-digits">
            <div class="flip-card seconds-card" [@flipAnim]="s1()">
              <div class="card-top">{{ s1() }}</div>
              <div class="card-bottom">{{ s1() }}</div>
              <div class="card-fold"></div>
            </div>
            <div class="flip-card seconds-card" [@flipAnim]="s2()">
              <div class="card-top">{{ s2() }}</div>
              <div class="card-bottom">{{ s2() }}</div>
              <div class="card-fold"></div>
            </div>
          </div>
        </div>
      </div>

      <!-- Date strip -->
      <div class="flip-date">
        <div class="date-card">{{ weekday() }}</div>
        <div class="date-card">{{ day() }}</div>
        <div class="date-card">{{ month() }}</div>
        <div class="date-card">{{ year() }}</div>
      </div>
    </div>
  `,
  styleUrls: ['./flip-clock.component.scss']
})
export class FlipClockComponent {
  @Input() time: Date = new Date();

  h1 = computed(() => Math.floor(this.time.getHours() / 10));
  h2 = computed(() => this.time.getHours() % 10);
  m1 = computed(() => Math.floor(this.time.getMinutes() / 10));
  m2 = computed(() => this.time.getMinutes() % 10);
  s1 = computed(() => Math.floor(this.time.getSeconds() / 10));
  s2 = computed(() => this.time.getSeconds() % 10);

  private readonly DAYS = ['DOMINGO','LUNES','MARTES','MIÉRCOLES','JUEVES','VIERNES','SÁBADO'];
  private readonly MONTHS = ['ENE','FEB','MAR','ABR','MAY','JUN','JUL','AGO','SEP','OCT','NOV','DIC'];

  weekday = computed(() => this.DAYS[this.time.getDay()]);
  day     = computed(() => String(this.time.getDate()).padStart(2,'0'));
  month   = computed(() => this.MONTHS[this.time.getMonth()]);
  year    = computed(() => String(this.time.getFullYear()));
}
