import { QueryProvider } from "./QueryProvider.jsx";
import { ErrorBoundary } from "../../components/feedback/ErrorBoundary.jsx";
import { Toaster } from "react-hot-toast";

export function AppProviders({ children }) {
  return (
    <ErrorBoundary>
      <QueryProvider>
        {children}
        <Toaster
          position="top-right"
          containerClassName="toast-container"
          toastOptions={{
            duration: 3500,
            className: "toast-card",
            success: { className: "toast-card toast-card-success" },
            error: { className: "toast-card toast-card-error" },
            loading: { className: "toast-card toast-card-loading" },
          }}
        />
      </QueryProvider>
    </ErrorBoundary>
  );
}
