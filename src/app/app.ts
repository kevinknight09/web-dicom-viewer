import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ViewerComponent } from './viewer-component/viewer-component';

@Component({
  selector: 'app-root',
  imports: [ ViewerComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('web-dicom-viewer');
}
