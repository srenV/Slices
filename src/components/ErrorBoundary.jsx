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
        <div className="min-h-screen flex items-center justify-center bg-[#faf7f2] px-4">
          <div className="text-center">
            <h1 className="font-display text-4xl text-[#e85d2a] mb-4">Mamma mia!</h1>
            <p className="text-[#6b5a45] mb-6">Da ist etwas schiefgelaufen.</p>
            <button
              onClick={() => this.setState({ hasError: false })}
              className="bg-[#1a1208] text-white px-6 py-3 rounded-full font-headline text-sm tracking-widest uppercase hover:bg-[#e85d2a] transition-colors"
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