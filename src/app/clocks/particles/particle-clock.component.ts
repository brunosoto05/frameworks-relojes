import { Component, Input, OnChanges, OnInit, OnDestroy, ElementRef, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-particle-clock',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="particle-wrap">
      <div class="clock-label">RELOJ DE PARTÍCULAS</div>
      <canvas #canvas class="particle-canvas" width="580" height="200"></canvas>
      <div class="particle-time">
        <span class="pt-h">{{ h }}</span>:
        <span class="pt-m">{{ m }}</span>:
        <span class="pt-s">{{ s }}</span>
      </div>
    </div>
  `,
  styleUrls: ['./particle-clock.component.scss']
})
export class ParticleClockComponent implements OnInit, OnChanges, OnDestroy, AfterViewInit {
  @Input() time: Date = new Date();
  @ViewChild('canvas') canvasRef!: ElementRef<HTMLCanvasElement>;

  h = ''; m = ''; s = '';

  private ctx!: CanvasRenderingContext2D;
  private particles: Particle[] = [];
  private targetPixels: { x: number; y: number }[] = [];
  private animId?: number;
  private initialized = false;

  ngOnInit(): void {
    this.updateStrings();
  }

  ngAfterViewInit(): void {
    this.ctx = this.canvasRef.nativeElement.getContext('2d')!;
    this.initialized = true;
    this.buildTarget();
    this.animate();
  }

  ngOnChanges(): void {
    this.updateStrings();
    if (this.initialized) this.buildTarget();
  }

  ngOnDestroy(): void {
    if (this.animId) cancelAnimationFrame(this.animId);
  }

  private updateStrings(): void {
    this.h = String(this.time.getHours()).padStart(2,'0');
    this.m = String(this.time.getMinutes()).padStart(2,'0');
    this.s = String(this.time.getSeconds()).padStart(2,'0');
  }

  private buildTarget(): void {
    if (!this.ctx) return;
    const canvas = this.canvasRef.nativeElement;
    const text = `${this.h}:${this.m}:${this.s}`;

    // Render text to find pixel positions
    const offscreen = document.createElement('canvas');
    offscreen.width = canvas.width;
    offscreen.height = canvas.height;
    const oCtx = offscreen.getContext('2d')!;
    oCtx.clearRect(0, 0, offscreen.width, offscreen.height);
    oCtx.fillStyle = '#fff';
    oCtx.font = 'bold 110px Orbitron, monospace';
    oCtx.textAlign = 'center';
    oCtx.textBaseline = 'middle';
    oCtx.fillText(text, canvas.width / 2, canvas.height / 2);

    const imageData = oCtx.getImageData(0, 0, canvas.width, canvas.height);
    this.targetPixels = [];

    // Sample pixels with gap=6 for performance
    for (let y = 0; y < canvas.height; y += 5) {
      for (let x = 0; x < canvas.width; x += 5) {
        const idx = (y * canvas.width + x) * 4;
        if (imageData.data[idx + 3] > 128) {
          this.targetPixels.push({ x, y });
        }
      }
    }

    // Assign targets to particles, create new ones if needed
    while (this.particles.length < this.targetPixels.length) {
      this.particles.push(new Particle(
        Math.random() * 580,
        Math.random() * 200
      ));
    }

    this.targetPixels.forEach((tp, i) => {
      if (this.particles[i]) this.particles[i].setTarget(tp.x, tp.y);
    });

    // Scatter excess particles
    for (let i = this.targetPixels.length; i < this.particles.length; i++) {
      this.particles[i].scatter();
    }
  }

  private animate(): void {
    const canvas = this.canvasRef.nativeElement;
    this.ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (const p of this.particles) {
      p.update();
      p.draw(this.ctx);
    }

    this.animId = requestAnimationFrame(() => this.animate());
  }
}

class Particle {
  x: number; y: number;
  tx: number; ty: number;
  vx = 0; vy = 0;
  scattered = false;
  hue: number;

  constructor(x: number, y: number) {
    this.x = x; this.y = y;
    this.tx = x; this.ty = y;
    this.hue = Math.random() * 60 + 160; // cyan-green range
  }

  setTarget(x: number, y: number): void {
    this.tx = x; this.ty = y;
    this.scattered = false;
  }

  scatter(): void {
    this.tx = Math.random() * 580;
    this.ty = Math.random() * 200;
    this.scattered = true;
  }

  update(): void {
    const dx = this.tx - this.x;
    const dy = this.ty - this.y;
    this.vx += dx * 0.08;
    this.vy += dy * 0.08;
    this.vx *= 0.75;
    this.vy *= 0.75;
    this.x += this.vx;
    this.y += this.vy;
  }

  draw(ctx: CanvasRenderingContext2D): void {
    if (this.scattered) return;
    const speed = Math.sqrt(this.vx * this.vx + this.vy * this.vy);
    const alpha = Math.min(1, 0.4 + (1 - Math.min(speed, 10) / 10) * 0.6);
    ctx.beginPath();
    ctx.arc(this.x, this.y, 2, 0, Math.PI * 2);
    ctx.fillStyle = `hsla(${this.hue}, 100%, 70%, ${alpha})`;
    ctx.shadowColor = `hsla(${this.hue}, 100%, 70%, 0.8)`;
    ctx.shadowBlur = 4;
    ctx.fill();
  }
}
