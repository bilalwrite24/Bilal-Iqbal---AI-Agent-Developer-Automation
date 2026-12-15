import React, { Component, ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, RefreshCw, Mail, MessageSquare } from 'lucide-react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error caught by portfolio ErrorBoundary:', error, errorInfo);
  }

  public handleReload = () => {
    window.location.reload();
  };

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#F3F0E8] text-[#171717] flex items-center justify-center p-6 paper-grain">
          <div className="max-w-xl w-full bg-white border-2 border-[#171717] rounded-xl p-8 text-center editorial-shadow">
            <div className="w-14 h-14 mx-auto mb-6 rounded-xl bg-[#FF665A]/15 border-2 border-[#FF665A] flex items-center justify-center text-[#D94336]">
              <AlertTriangle className="w-7 h-7" />
            </div>

            <h1 className="font-display text-3xl font-extrabold uppercase tracking-tight text-[#171717] mb-2">
              Bilal Iqbal Portfolio
            </h1>
            <p className="text-[#4A4945] text-sm mb-6 leading-relaxed">
              We encountered a temporary rendering issue. You can reload the page or reach Bilal directly via email or WhatsApp.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 mb-8">
              <button
                onClick={this.handleReload}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#315CFF] hover:bg-[#1E44D6] text-white font-semibold text-sm transition-colors cursor-pointer"
              >
                <RefreshCw className="w-4 h-4" />
                Reload Portfolio
              </button>
              <a
                href="https://wa.me/923209635410"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#171717] hover:bg-[#315CFF] text-[#F3F0E8] font-semibold text-sm transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                WhatsApp Bilal
              </a>
              <a
                href="mailto:bilalwrite24@gmail.com"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#F3F0E8] hover:bg-[#EAE5D9] text-[#171717] border-2 border-[#171717] font-semibold text-sm transition-colors"
              >
                <Mail className="w-4 h-4" />
                Email Bilal
              </a>
            </div>

            {this.state.error && (
              <details className="text-left bg-[#171717] border border-[#171717] rounded-lg p-4 text-xs text-[#F3F0E8] font-mono">
                <summary className="cursor-pointer text-[#B8C8B0] font-medium mb-1">
                  Technical Diagnostic Details
                </summary>
                <p className="text-[#FF665A] break-words mt-2">{this.state.error.toString()}</p>
              </details>
            )}
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
