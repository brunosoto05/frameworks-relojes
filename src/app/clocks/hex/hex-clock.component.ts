import { Component, Input, computed } from '@angular/core';
import { CommonModule } from '@angular/common';

interface HexCell {
  id: string;
  x: number;
  y: number;
  type: 'h' | 'm' | 's';
  index: number;
  active: boolean;
  points: string;
}

@Component({
  selector: 'app-hex-clock',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="hex-wrap">
      <div class="clock-label">RELOJ HEXAGONAL</div>

      <svg class="hex-svg" [attr.viewBox]="viewBox" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <filter id="hexGlow">
            <feGaussianBlur stdDeviation="3" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>

        @for (cell of cells(); track cell.id) {
          <polygon
            [attr.points]="cell.points"
            [attr.fill]="cellFill(cell)"
            [attr.stroke]="cellStroke(cell)"
            stroke-width="1"
            [attr.filter]="cell.active ? 'url(#hexGlow)' : 'none'"
            [attr.opacity]="cell.active ? 1 : 0.25"
          />
        }

        <!-- Labels -->
        <text [attr.x]="labelPos('h').x" [attr.y]="labelPos('h').y"
          text-anchor="middle" fill="rgba(0,229,255,0.6)"
          font-family="Orbitron,monospace" font-size="11" font-weight="600">HRS</text>
        <text [attr.x]="labelPos('m').x" [attr.y]="labelPos('m').y"
          text-anchor="middle" fill="rgba(0,255,136,0.6)"
          font-family="Orbitron,monospace" font-size="11" font-weight="600">MIN</text>
        <text [attr.x]="labelPos('s').x" [attr.y]="labelPos('s').y"
          text-anchor="middle" fill="rgba(255,0,170,0.6)"
          font-family="Orbitron,monospace" font-size="11" font-weight="600">SEG</text>
      </svg>

      <div class="hex-readout">
        <span class="hr-h">{{ h() }}</span>
        <span class="hr-sep">:</span>
        <span class="hr-m">{{ m() }}</span>
        <span class="hr-sep">:</span>
        <span class="hr-s">{{ s() }}</span>
      </div>
    </div>
  `,
  styleUrls: ['./hex-clock.component.scss']
})
export class HexClockComponent {
  @Input() time: Date = new Date();

  readonly hexR = 18;   // hex radius
  readonly gap  = 2;
  readonly viewBox = '0 0 580 200';

  h = computed(() => String(this.time.getHours()).padStart(2,'0'));
  m = computed(() => String(this.time.getMinutes()).padStart(2,'0'));
  s = computed(() => String(this.time.getSeconds()).padStart(2,'0'));

  private hexPoints(cx: number, cy: number, r: number): string {
    return Array.from({ length: 6 }, (_, i) => {
      const a = (Math.PI / 3) * i - Math.PI / 6;
      return `${cx + r * Math.cos(a)},${cy + r * Math.sin(a)}`;
    }).join(' ');
  }

  private buildRow(
    type: 'h' | 'm' | 's',
    count: number,
    startX: number,
    cy: number
  ): HexCell[] {
    const w = this.hexR * Math.sqrt(3) + this.gap;
    const val = type === 'h' ? this.time.getHours()
               : type === 'm' ? this.time.getMinutes()
               : this.time.getSeconds();

    return Array.from({ length: count }, (_, i) => {
      const cx = startX + i * w;
      return {
        id: `${type}-${i}`,
        x: cx, y: cy,
        type, index: i,
        active: i < val,
        points: this.hexPoints(cx, cy, this.hexR)
      };
    });
  }

  cells = computed((): HexCell[] => {
    return [
      ...this.buildRow('h', 24, 25, 65),
      ...this.buildRow('m', 60, 10, 130),
      ...this.buildRow('s', 60, 10, 185),
    ];
  });

  cellFill(cell: HexCell): string {
    if (!cell.active) return 'rgba(255,255,255,0.02)';
    const map = { h: 'rgba(0,229,255,0.25)', m: 'rgba(0,255,136,0.2)', s: 'rgba(255,0,170,0.2)' };
    return map[cell.type];
  }

  cellStroke(cell: HexCell): string {
    if (!cell.active) return 'rgba(255,255,255,0.08)';
    const map = { h: '#00e5ff', m: '#00ff88', s: '#ff00aa' };
    return map[cell.type];
  }

  labelPos(type: 'h' | 'm' | 's'): { x: number; y: number } {
    // Left of each row
    return { h: { x: 555, y: 68 }, m: { x: 566, y: 133 }, s: { x: 566, y: 188 } }[type];
  }
}
