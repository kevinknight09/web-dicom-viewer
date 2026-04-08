import {
  Component,
  ElementRef,
  ViewChild,
  AfterViewInit
} from '@angular/core';

import { DicomService } from '../core/dicom-service';

@Component({
  selector: 'app-viewer',
  templateUrl: './viewer-component.html',
  styleUrls: ['./viewer-component.css']
})
export class ViewerComponent implements AfterViewInit {

  @ViewChild('viewer', { static: true })
  viewerRef!: ElementRef<HTMLDivElement>;

  dicomService = new DicomService();

  async ngAfterViewInit() {
    await this.dicomService.init(this.viewerRef.nativeElement);
  }

  async onFileChange(event: any) {
    const file = event.target.files[0];
    if (!file) return;

    await this.dicomService.loadImage(file);
  }
}