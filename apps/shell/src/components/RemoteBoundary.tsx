import { Component, type ReactNode } from "react";
import { StatusFeedback } from "./StatusFeedback";

type RemoteBoundaryProps = {
  children: ReactNode;
};

type RemoteBoundaryState = {
  hasError: boolean;
};

export class RemoteBoundary extends Component<RemoteBoundaryProps, RemoteBoundaryState> {
  state: RemoteBoundaryState = { hasError: false };

  static getDerivedStateFromError(): RemoteBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <StatusFeedback
          status="error"
          message="No se pudo cargar el microfrontend. Verifica que esté en ejecución."
        />
      );
    }

    return this.props.children;
  }
}
