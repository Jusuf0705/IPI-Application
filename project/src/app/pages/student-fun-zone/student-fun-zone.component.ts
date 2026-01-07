import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import { WhiteboardComponent } from '../student-fun-zone-tools/whiteboard/whiteboard.component';
import { KanbanComponent } from '../student-fun-zone-tools/kanban/kanban.component';
import { VisionboardComponent } from '../student-fun-zone-tools/visionboard/visionboard.component';

type ToolKey = 'whiteboard' | 'kanban' | 'visionboard';

@Component({
  selector: 'app-student-fun-zone',
  standalone: true,
  imports: [CommonModule, WhiteboardComponent, KanbanComponent, VisionboardComponent],
  templateUrl: './student-fun-zone.component.html',
  styleUrls: ['./student-fun-zone.component.scss'],
})
export class StudentFunZoneComponent {
  currentColor(currentColor: any) {
    throw new Error('Method not implemented.');
  }
  onColorChange(event: Event) {
    throw new Error('Method not implemented.');
  }
  brushSize(brushSize: any) {
    throw new Error('Method not implemented.');
  }
  onBrushSizeChange(event: Event) {
    throw new Error('Method not implemented.');
  }
  toggleEraser() {
    throw new Error('Method not implemented.');
  }
  activeTool: ToolKey = 'whiteboard';
  isErasing: any;

  setTool(tool: ToolKey): void {
    this.activeTool = tool;
  }
}
