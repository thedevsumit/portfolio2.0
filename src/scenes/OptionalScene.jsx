import { Component } from 'react'

let webGLAvailable

// Three.js r170 requires WebGL 2. Probe once, then free the temporary context.
export function supportsWebGL() {
  if (webGLAvailable !== undefined) return webGLAvailable

  try {
    const context = document.createElement('canvas').getContext('webgl2')
    webGLAvailable = Boolean(context)
    context?.getExtension('WEBGL_lose_context')?.loseContext()
  } catch {
    webGLAvailable = false
  }

  return webGLAvailable
}

// A decorative 3D scene must never take down the portfolio.
export class OptionalScene extends Component {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}
