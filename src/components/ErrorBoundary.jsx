import { Component } from "react";
import { Home, RefreshCw } from "lucide-react";

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    console.error("[Elyse ErrorBoundary] Caught error:", error);
    console.error("[Elyse ErrorBoundary] Component stack:", info.componentStack);
  }

  handleReload = () => {
    this.setState({ hasError: false, error: null });
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-boundary-page">
          <div className="error-boundary-content">
            <div className="error-boundary-icon">⚠️</div>
            <p className="eyebrow">Elyse Restaurant · Something Went Wrong</p>
            <h2>An Unexpected <em>Error Occurred</em></h2>
            <p style={{ color: "var(--muted)", lineHeight: 1.8, maxWidth: 520, margin: "0 auto 32px" }}>
              We apologise for the inconvenience. Our team has been notified.
              Please try refreshing the page or return to the home page.
            </p>
            {process.env.NODE_ENV === "development" && this.state.error && (
              <pre className="error-boundary-stack">
                {this.state.error.toString()}
              </pre>
            )}
            <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
              <button className="btn btn-gold" onClick={this.handleReload}>
                <RefreshCw size={16} /> Refresh Page
              </button>
              <a className="btn" href="/">
                <Home size={16} /> Return Home
              </a>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
