import { Component } from "react";
import type { ErrorInfo, ReactNode } from "react";
import { Button } from "./button";
import { AlertTriangle, RefreshCcw } from "lucide-react";

interface Props {
  children?: ReactNode;
}

interface State {
  hasError: boolean;
}

class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false
  };

  public static getDerivedStateFromError(): State {
    // Update state so the next render will show the fallback UI.
    return { hasError: true };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Uncaught error:", error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-slate-50 dark:bg-[#030712] flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-white dark:bg-[#09090b] border border-slate-200 dark:border-white/5 rounded-[2.5rem] p-10 text-center shadow-2xl">
            <div className="w-20 h-20 bg-red-500/10 rounded-3xl flex items-center justify-center mx-auto mb-6">
               <AlertTriangle className="w-10 h-10 text-red-500" />
            </div>
            <h2 className="text-2xl font-black tracking-tighter mb-2">Command Centre Offline</h2>
            <p className="text-slate-500 text-sm mb-8 leading-relaxed">
              A component failed to load correctly. Don't worry, your interview data is safe.
            </p>
            <Button 
              onClick={() => window.location.reload()} 
              className="w-full bg-[#05979A] hover:bg-[#047d80] text-white font-black uppercase text-xs h-12 rounded-xl"
            >
              <RefreshCcw className="w-4 h-4 mr-2" /> Restart System
            </Button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;