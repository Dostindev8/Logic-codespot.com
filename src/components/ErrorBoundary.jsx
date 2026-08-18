import { Component } from 'react'

/**
 * Isolates a subtree so a 3D/WebGL failure never blanks the whole site.
 */
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch() {
    /* swallow — fallback UI is enough; no PII in logs */
  }

  render() {
    if (this.state.hasError) return this.props.fallback ?? null
    return this.props.children
  }
}
