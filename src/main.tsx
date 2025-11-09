import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { SupportWidget } from './components/SupportWidget'

// Global init function for embedding
declare global {
  interface Window {
    initSupportWidget: (options?: { companyName?: string }) => void;
  }
}

window.initSupportWidget = (options?: { companyName?: string }) => {
  // Create a container div if it doesn't exist
  let container = document.getElementById('support-widget-root');
  if (!container) {
    container = document.createElement('div');
    container.id = 'support-widget-root';
    document.body.appendChild(container);
  }

  // Render the widget
  const root = createRoot(container);
  root.render(
    <StrictMode>
      <SupportWidget companyName={options?.companyName} />
    </StrictMode>
  );
};

// Auto-initialize if running in dev mode (for testing)
if (import.meta.env.DEV) {
  const rootElement = document.getElementById('root');
  if (rootElement) {
    const root = createRoot(rootElement);
    root.render(
      <StrictMode>
        <div className="p-8">
          <h1 className="text-3xl font-bold mb-4">Support Widget Demo</h1>
          <p className="mb-4">The chat widget should appear in the bottom-right corner.</p>
          <SupportWidget companyName="Demo Company" />
        </div>
      </StrictMode>
    );
  }
}
