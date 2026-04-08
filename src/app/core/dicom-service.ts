import {
    RenderingEngine,
    Enums,
    init as csRenderInit,
    StackViewport
} from '@cornerstonejs/core';

import {
    init as csToolsInit,
    addTool,
    PanTool,
    ZoomTool,
    WindowLevelTool
} from '@cornerstonejs/tools';

import dicomImageLoader from '@cornerstonejs/dicom-image-loader';

export class DicomService {
    renderingEngine!: RenderingEngine;
    viewportId = 'CT_VIEW';
    renderingEngineId = 'ENGINE_1';

    async init(element: HTMLDivElement) {
        // Init core + tools
        await csRenderInit();
        csToolsInit();

        dicomImageLoader.init();

        // Create rendering engine
        this.renderingEngine = new RenderingEngine(this.renderingEngineId);

        // Setup viewport
        this.renderingEngine.enableElement({
            viewportId: this.viewportId,
            element,
            type: Enums.ViewportType.STACK
        });

        // Add tools
        addTool(PanTool);
        addTool(ZoomTool);
        addTool(WindowLevelTool);
    }

    async loadImage(file: File) {
        const imageId = dicomImageLoader.wadouri.fileManager.add(file);

        const viewport = this.renderingEngine.getViewport(this.viewportId);


        if (viewport instanceof StackViewport) {
            await viewport.setStack([imageId], 0);
            viewport.render();
        } else {
            console.error('Viewport is not a StackViewport');
        }

        viewport.render();
    }
}