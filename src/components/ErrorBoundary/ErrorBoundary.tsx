import { Component, type ReactNode } from 'react';

type Props = {
  children: ReactNode;
  onRetry: () => void;
};

type State = {
  hasError: boolean;
};

export class ErrorBoundary extends Component<Props, State> {
  state: State = {
    hasError: false,
  };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error('Error caught by ErrorBoundary:', error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <button
          onClick={() => {
            this.setState({ hasError: false });
            this.props.onRetry();
          }}
        >
          An error occurred while displaying this card. Please try again.
        </button>
      );
    }

    return this.props.children;
  }
}
