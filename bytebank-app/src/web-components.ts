// src/web-components.ts
import React from 'react';
// Instale com: npm i @r2wc/react-to-web-component
import r2wc from '@r2wc/react-to-web-component';
import App from './App'; // Importa seu componente principal
import { BrowserRouter } from 'react-router-dom';

// A sua alteração para usar React.createElement está perfeita e é funcionalmente
// idêntica ao JSX. Vamos mantê-la.
const AppWithRouter = () => 
  React.createElement(
    BrowserRouter,
    null,
    React.createElement(App, null)
  );

// CORREÇÃO: A biblioteca detecta o React 18 automaticamente.
// Não é necessário passar um segundo argumento com opções de renderização.
const WebComponent = r2wc(AppWithRouter);

// Define a tag HTML customizada. O Host Angular vai criar essa tag para renderizar o app.
customElements.define('bytebank-app-root', WebComponent);
