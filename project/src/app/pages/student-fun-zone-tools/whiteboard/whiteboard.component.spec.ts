import { ComponentFixture, TestBed } from '@angular/core/testing';
import { WhiteboardComponent } from './whiteboard.component';

describe('WhiteboardComponent', () => {
  let component: WhiteboardComponent;
  let fixture: ComponentFixture<WhiteboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [WhiteboardComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(WhiteboardComponent);
    component = fixture.componentInstance;

    const canvas: HTMLCanvasElement = fixture.nativeElement.querySelector('canvas');
    spyOn(canvas, 'getContext').and.returnValue({
      beginPath: () => {},
      clearRect: () => {},
      lineTo: () => {},
      stroke: () => {},
      moveTo: () => {},
      lineCap: 'round',
      lineJoin: 'round',
      lineWidth: 1,
      strokeStyle: '#000',
    } as unknown as CanvasRenderingContext2D);

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should toggle eraser', () => {
    const initial = component.isErasing;
    component.toggleEraser();
    expect(component.isErasing).toBe(!initial);
  });
});
