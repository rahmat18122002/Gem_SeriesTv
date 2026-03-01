import React from 'react';

interface Props {
  children: React.ReactNode;
}

interface State {
  hasError: boolean;
}

class ErrorBoundary extends React.Component<Props, State> {
  // FIX: Reverted to using a standard constructor. The class property syntax, while modern,
  // appears to be causing a type inference issue where `this.props` is not recognized.
  // A constructor is the most robust way to ensure the component is set up correctly.
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): State {
    // Update state so the next render will show the fallback UI.
    console.error("Error boundary caught an error on derive state:", error);
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    // You can also log the error to an error reporting service
    console.error("Uncaught error in a component:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      // You can render any custom fallback UI
      // For this app, we want to hide the broken component (e.g., a failed ad).
      return null;
    }

    return this.props.children;
  }
}

export default ErrorBoundary;