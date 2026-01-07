import { ComponentFixture, TestBed } from '@angular/core/testing';
import { VisionboardComponent } from './visionboard.component';

describe('VisionboardComponent', () => {
  let component: VisionboardComponent;
  let fixture: ComponentFixture<VisionboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VisionboardComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(VisionboardComponent);
    component = fixture.componentInstance;

    spyOn(localStorage, 'getItem').and.returnValue(null);
    spyOn(localStorage, 'setItem').and.stub();
    spyOn(localStorage, 'removeItem').and.stub();
    spyOn(window, 'alert').and.stub();
    spyOn(window, 'confirm').and.returnValue(true);

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should add note', () => {
    component.addNote();
    const last = component.items[component.items.length - 1];
    expect(last.type).toBe('note');
    expect(typeof last.text).toBe('string');
  });

  it('should add sample images in order (1..4)', () => {
    component.addImageFlow();
    component.addImageFlow();
    component.addImageFlow();
    component.addImageFlow();

    const imgs = component.items.filter(x => x.type === 'image');
    expect(imgs.length).toBe(4);
    expect(imgs[0].src).toContain('slika1.png');
    expect(imgs[1].src).toContain('slika2.png');
    expect(imgs[2].src).toContain('slika3.png');
    expect(imgs[3].src).toContain('slika4.png');
  });

  it('should remove item', () => {
    component.addNote();
    const id = component.items[0].id;
    component.removeItem(id);
    expect(component.items.find(x => x.id === id)).toBeUndefined();
  });
});
