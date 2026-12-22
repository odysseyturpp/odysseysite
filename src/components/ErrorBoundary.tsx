import React from 'react';

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<{ children: React.ReactNode }, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error): void {
    console.error('Odyssey Tur runtime error:', error);
  }

  render(): React.ReactNode {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#092B40] text-white flex flex-col items-center justify-center px-6 text-center">
          <p className="text-xs tracking-widest text-[#B99A69] mb-4">Odyssey Tur</p>
          <h1 className="font-display text-3xl md:text-4xl mb-4">
            Algo interrompeu a navegação.
          </h1>
          <p className="text-[#DCE8ED] max-w-md mb-8 text-sm leading-relaxed">
            Recarregue a página para retomar a exploração dos destinos e experiências.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="px-6 py-3 bg-[#B99A69] text-[#092B40] text-sm font-semibold hover:bg-white transition-colors"
          >
            Recarregar página
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
