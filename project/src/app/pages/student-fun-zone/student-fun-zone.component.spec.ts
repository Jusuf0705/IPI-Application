import { ComponentFixture, TestBed } from '@angular/core/testing';
import { StudentFunZoneComponent } from './student-fun-zone.component';

describe('StudentFunZoneComponent', () => {
  let component: StudentFunZoneComponent;
  let fixture: ComponentFixture<StudentFunZoneComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [StudentFunZoneComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(StudentFunZoneComponent);
    component = fixture.componentInstance;

    // Mock canvas context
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

  it('should update brush size', () => {
    const event = { target: { value: '10' } } as unknown as Event;
    component.onBrushSizeChange(event);
    expect(component.brushSize).toBe(10);
  });

  it('should update color and disable eraser', () => {
    component.isErasing = true;
    const event = { target: { value: '#ff0000' } } as unknown as Event;
    component.onColorChange(event);
    expect(component.currentColor).toBe('#ff0000');
    expect(component.isErasing).toBeFalse();
  });
});
