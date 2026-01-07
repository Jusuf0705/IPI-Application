import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';

type VisionItemType = 'note' | 'quote' | 'image';

interface VisionItem {
  id: string;
  type: VisionItemType;
  className: string;

  text?: string;

  src?: string;

  left: number;
  top: number;
}

@Component({
  selector: 'app-visionboard',
  standalone: true,
  templateUrl: './visionboard.component.html',
  styleUrls: ['./visionboard.component.scss'],
})
export class VisionboardComponent implements OnInit {
  @ViewChild('boardEl', { static: true })
  boardRef!: ElementRef<HTMLElement>;

  @ViewChild('fileInput', { static: false })
  fileInputRef?: ElementRef<HTMLInputElement>;

  items: VisionItem[] = [];

  boardBg = 'assets/vision-board/pluto.png';

  private readonly storageKey = 'visionBoardItems_v5';
  private readonly storageImgIndexKey = 'visionBoardSampleImgIndex_v3';

  private readonly colors = ['color1', 'color2', 'color3', 'color4', 'color5', 'color6'];

  private readonly sampleImages = [
    'assets/vision-board/slika1.png',
    'assets/vision-board/slika2.png',
    'assets/vision-board/slika3.png',
    'assets/vision-board/slika4.png',
  ];

  private readonly sampleQuotes = [
    '“Svaka dovoljno napredna tehnologija jednaka je magiji.” – Arthur C. Clarke',
    '“Tehnologija je riječ koja opisuje nešto što još ne funkcioniše.” – Douglas Adams',
    '“Ne osnivate zajednice. Zajednice već postoje. Pitanje je kako im možete pomoći da budu bolje.” – Mark Zuckerberg',
  ];

  private sampleImageIndex = 0;

  private draggingId: string | null = null;
  private dragOffsetX = 0;
  private dragOffsetY = 0;

  ngOnInit(): void {
    this.loadBoard();
    this.loadSampleIndex();
  }

  addNote(): void {
    const color = this.colors[Math.floor(Math.random() * this.colors.length)];
    this.items.push({
      id: this.uid(),
      type: 'note',
      className: `note ${color}`,
      text: 'Napiši nešto...',
      left: this.rand(30, 520),
      top: this.rand(30, 320),
    });
  }

  addQuote(): void {
    const t = this.sampleQuotes[Math.floor(Math.random() * this.sampleQuotes.length)];
    this.items.push({
      id: this.uid(),
      type: 'quote',
      className: 'quote',
      text: t,
      left: this.rand(30, 480),
      top: this.rand(30, 300),
    });
  }

  addImageFlow(): void {
    if (this.sampleImageIndex < this.sampleImages.length) {
      const src = this.sampleImages[this.sampleImageIndex];
      this.sampleImageIndex++;
      this.persistSampleIndex();
      this.addImageItem(src);
      return;
    }
    this.openFilePicker();
  }

  private openFilePicker(): void {
    const input = this.fileInputRef?.nativeElement;
    if (!input) return;
    input.value = '';
    input.click();
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (!input.files || input.files.length === 0) return;

    const file = input.files[0];
    const reader = new FileReader();

    reader.onload = () => {
      const src = String(reader.result || '');
      this.addImageItem(src);
    };

    reader.readAsDataURL(file);
  }

  private addImageItem(src: string): void {
    this.items.push({
      id: this.uid(),
      type: 'image',
      className: 'pinned-img',
      src,
      left: this.rand(30, 480),
      top: this.rand(30, 300),
    });
  }

  onEditableBlur(event: Event, item: VisionItem): void {
    const el = event.target as HTMLElement;

    item.text = el.innerText ?? '';
  }

  removeItem(id: string): void {
    this.items = this.items.filter(i => i.id !== id);
  }

  saveBoard(): void {
    localStorage.setItem(this.storageKey, JSON.stringify(this.items));
    alert('Board saved!');
  }

  loadBoard(): void {
    const raw = localStorage.getItem(this.storageKey);
    if (!raw) return;

    try {
      const parsed = JSON.parse(raw) as any[];
      if (!Array.isArray(parsed)) return;

      this.items = parsed.map(x => ({
        id: String(x?.id ?? this.uid()),
        type: (x?.type === 'note' || x?.type === 'quote' || x?.type === 'image') ? x.type : 'note',
        className: String(x?.className ?? 'note color1'),
        text: typeof x?.text === 'string' ? x.text : undefined,
        src: typeof x?.src === 'string' ? x.src : undefined,
        left: Number.isFinite(x?.left) ? x.left : 60,
        top: Number.isFinite(x?.top) ? x.top : 60,
      }));
    } catch {
    }
  }

  clearBoard(): void {
    if (!confirm('Očistiti ploču?')) return;

    this.items = [];
    localStorage.removeItem(this.storageKey);

    this.sampleImageIndex = 0;
    localStorage.removeItem(this.storageImgIndexKey);
  }

  onPointerDown(e: PointerEvent, item: VisionItem): void {
    const target = e.target as HTMLElement;
    if (target?.classList?.contains('delete-btn')) return;

    if (target?.classList?.contains('content')) return;

    this.draggingId = item.id;

    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    this.dragOffsetX = e.clientX - rect.left;
    this.dragOffsetY = e.clientY - rect.top;

    (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
  }

  onPointerMove(e: PointerEvent): void {
    if (!this.draggingId) return;

    const boardRect = this.boardRef.nativeElement.getBoundingClientRect();
    const x = e.clientX - boardRect.left - this.dragOffsetX;
    const y = e.clientY - boardRect.top - this.dragOffsetY;

    const item = this.items.find(i => i.id === this.draggingId);
    if (!item) return;

    item.left = this.clamp(x, 0, boardRect.width - 60);
    item.top = this.clamp(y, 0, boardRect.height - 60);
  }

  onPointerUp(): void {
    this.draggingId = null;
  }

  trackById(_: number, item: VisionItem): string {
    return item.id;
  }

  private persistSampleIndex(): void {
    localStorage.setItem(this.storageImgIndexKey, String(this.sampleImageIndex));
  }

  private loadSampleIndex(): void {
    const raw = localStorage.getItem(this.storageImgIndexKey);
    const n = raw ? Number(raw) : 0;
    this.sampleImageIndex = Number.isFinite(n) ? Math.max(0, Math.min(4, n)) : 0;
  }

  private uid(): string {
    return Math.random().toString(16).slice(2) + Date.now().toString(16);
  }

  private rand(min: number, max: number): number {
    return Math.floor(min + Math.random() * (max - min + 1));
  }

  private clamp(n: number, min: number, max: number): number {
    return Math.max(min, Math.min(max, n));
  }
}
