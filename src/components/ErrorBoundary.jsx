import { Component } from 'react'

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-background px-4">
          <div className="text-center">
            <h1 className="font-display text-4xl text-primary mb-4">Mamma mia!</h1>
            <p className="text-on-surface-variant mb-6">Da ist etwas schiefgelaufen.</p>
            <button
              type="button"
              onClick={() => this.setState({ hasError: false })}
              className="bg-charcoal text-background px-6 py-3 rounded-full font-headline text-sm tracking-widest uppercase hover:bg-primary transition-colors"
            >
              Nochmal versuchen
            </button>
          </div>
        </div>
      )
    }
    return this.props.children
  }
}