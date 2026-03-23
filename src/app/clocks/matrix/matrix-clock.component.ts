import { Component, Input, OnChanges, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-matrix-clock',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="matrix-wrap">
      <div class="clock-label">CASCADA MATRIX</div>
      <div class="matrix-display">

        <!-- Rain columns -->
        <div class="rain-container">
          @for (col of rainCols; track col.id) {
            <div class="rain-col" [style.left]="col.left + 'px'" [style.animation-duration]="col.speed + 's'"
              [style.animation-delay]="col.delay + 's'">
              @for (char of col.chars; track $index) {
                <span class="rain-char" [class.bright]="char.bright">{{ char.c }}</span>
              }
            </div>
          }
        </div>

        <!-- Overlay: Big time digits -->
        <div class="time-overlay">
          <div class="matrix-time">
            <span class="mt-h">{{ h }}</span>
            <span class="mt-sep">:</span>
            <span class="mt-m">{{ m }}</span>
            <span class="mt-sep">:</span>
            <span class="mt-s">{{ s }}</span>
          </div>
          <div class="matrix-date">{{ dateStr }}</div>
        </div>

      </div>
    </div>
  `,
  styleUrls: ['./matrix-clock.component.scss']
})
export class MatrixClockComponent implements OnInit, OnChanges, OnDestroy {
  @Input() time: Date = new Date();

  h = '';
  m = '';
  s = '';
  dateStr = '';

  rainCols: { id: number; left: number; speed: number; delay: number; chars: { c: string; bright: boolean }[] }[] = [];

  private readonly CHARS = 'アイウエオカキクケコサシスセソタチツテトナニヌネノ01234567890ABCDEFGHIJKLMNOPQRSTUVWXYZ+-=<>{}[]';

  private charInterval?: ReturnType<typeof setInterval>;

  ngOnInit(): void {
    this.generateRain();
    this.charInterval = setInterval(() => this.randomizeChars(), 150);
  }

  ngOnChanges(): void {
    this.h = String(this.time.getHours()).padStart(2,'0');
    this.m = String(this.time.getMinutes()).padStart(2,'0');
    this.s = String(this.time.getSeconds()).padStart(2,'0');
    this.dateStr = this.time.toLocaleDateString('es', { day:'2-digit', month:'short', year:'numeric' });
  }

  ngOnDestroy(): void {
    if (this.charInterval) clearInterval(this.charInterval);
  }

  private generateRain(): void {
    this.rainCols = Array.from({ length: 18 }, (_, i) => ({
      id: i,
      left: i * 32,
      speed: 2 + Math.random() * 4,
      delay: -Math.random() * 5,
      chars: this.randomChars(12)
    }));
  }

  private randomChars(n: number): { c: string; bright: boolean }[] {
    return Array.from({ length: n }, (_, i) => ({
      c: this.CHARS[Math.floor(Math.random() * this.CHARS.length)],
      bright: i === 0
    }));
  }

  private randomizeChars(): void {
    this.rainCols = this.rainCols.map(col => ({
      ...col,
      chars: col.chars.map((ch, i) =>
        Math.random() < 0.3
          ? { c: this.CHARS[Math.floor(Math.random() * this.CHARS.length)], bright: i === 0 }
          : ch
      )
    }));
  }
}
