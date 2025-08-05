// src/app/react-wrapper/react-wrapper.component.ts
import { AfterViewInit, Component, ElementRef, ViewChild } from '@angular/core';

// Importa os tipos do React para uma tipagem mais forte e clara
import type { ComponentType } from 'react';
import type { Root } from 'react-dom/client';

// Define tipos para os módulos que esperamos carregar dinamicamente
type ReactModule = { default: ComponentType };
type ReactDOMClientModule = { createRoot: (container: Element) => Root };

@Component({
  selector: 'app-react-wrapper',
  standalone: false,
  templateUrl: './react-app-wrapper.html', // Um container para o nosso MFE
})
export class ReactAppWrapperComponent implements AfterViewInit {
  @ViewChild('reactContainer') containerRef!: ElementRef;

  async ngAfterViewInit() {
    console.log('Bytebank module:', await import('bytebank/App'));
    try {
      await this.loadRemoteScript('http://localhost:4201/remoteEntry.js');
      // 1. Importa o componente 'App' exposto pelo MFE 'bytebank'
      const { default: App } = await import('bytebank/App') as ReactModule;

      // 2. Importa as bibliotecas compartilhadas do ecossistema React
      const React = await import('react');
      const { createRoot } = await import('react-dom/client') as ReactDOMClientModule;

      // 3. Usa o createRoot para renderizar o componente React dentro do nosso container
      const root = createRoot(this.containerRef.nativeElement);
      root.render(React.createElement(App));

    } catch (error) {
      console.error('Erro ao carregar ou renderizar o MFE React:', error);
    }
  }

  loadRemoteScript(remoteEntryUrl: string): Promise<void> {
  return new Promise<void>((resolve, reject) => {
    const existingScript = document.querySelector(`script[src="${remoteEntryUrl}"]`);
    if (existingScript) {
      resolve();
      return;
    }

    const script = document.createElement('script');
    script.src = remoteEntryUrl;
    script.type = 'text/javascript';
    script.async = true;

    script.onload = () => {
      console.log(`Remote script loaded: ${remoteEntryUrl}`);
      resolve();
    };

    script.onerror = () => {
      reject(new Error(`Failed to load remote script: ${remoteEntryUrl}`));
    };

    document.head.appendChild(script);
  });
}
}
