import { AfterViewInit, Component, ElementRef, ViewChild } from '@angular/core';

@Component({
  selector: 'app-whiteboard',
  templateUrl: './whiteboard.component.html',
  styleUrls: ['./whiteboard.component.scss'],
})
export class WhiteboardComponent implements AfterViewInit {
  @ViewChild('board', { static: true })
  boardRef!: ElementRef<HTMLCanvasElement>;

  private ctx!: CanvasRenderingContext2D;

  drawing = false;
  currentColor = '#000000';
  brushSize = 3;
  isErasing = false;

  ngAfterViewInit(): void {
    const canvas = this.boardRef.nativeElement;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas 2D context nije dostupan.');

    this.ctx = ctx;
    this.ctx.lineCap = 'round';
    this.ctx.lineJoin = 'round';
  }

  onColorChange(event: Event): void {
    this.currentColor = (event.target as HTMLInputElement).value;
    this.isErasing = false;
  }

  onBrushSizeChange(event: Event): void {
    this.brushSize = Number((event.target as HTMLInputElement).value);
  }

  toggleEraser(): void {
    this.isErasing = !this.isErasing;
  }

  clearBoard(): void {
    const canvas = this.boardRef.nativeElement;
    this.ctx.clearRect(0, 0, canvas.width, canvas.height);
    this.ctx.beginPath();
  }

  saveBoard(): void {
    const canvas = this.boardRef.nativeElement;
    const image = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.href = image;
    link.download = 'moj_crtez.png';
    link.click();
  }

  startDraw(e: MouseEvent | TouchEvent): void {
    this.drawing = true;
    this.draw(e);
  }

  endDraw(): void {
    this.drawing = false;
    this.ctx.beginPath();
  }

  draw(e: MouseEvent | TouchEvent): void {
    if (!this.drawing) return;

    const canvas = this.boardRef.nativeElement;
    const rect = canvas.getBoundingClientRect();

    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;

    const clientX =
      e instanceof MouseEvent ? e.clientX : e.touches?.[0]?.clientX ?? 0;
    const clientY =
      e instanceof MouseEvent ? e.clientY : e.touches?.[0]?.clientY ?? 0;

    const x = (clientX - rect.left) * scaleX;
    const y = (clientY - rect.top) * scaleY;

    this.ctx.lineWidth = this.brushSize;
    this.ctx.strokeStyle = this.isErasing ? '#FFFFFF' : this.currentColor;

    this.ctx.lineTo(x, y);
    this.ctx.stroke();
    this.ctx.beginPath();
    this.ctx.moveTo(x, y);

    if (e instanceof TouchEvent) e.preventDefault();
  }
}
