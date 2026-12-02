
import React from 'react'

class ErrorBoundary extends React.Component {

    constructor(props) {
        super(props)

        this.state = {
            hasError: false
        }
    }

    static getDerivedStateFromError(error) {
        return {
            hasError: true
        }
    }

    componentDidCatch(error, info) {
        console.error("Error caught:", error)
        console.error("Error details:", info)
    }

    render() {

        if (this.state.hasError) {

            return (
                <div className="min-h-screen flex flex-col justify-center items-center">

                    <h1 className="text-3xl font-bold text-red-600">
                        Oops! Something went wrong.
                    </h1>

                    <p className="mt-3">
                        An unexpected error occurred.
                    </p>

                    <button
                        onClick={() => window.location.reload()}
                        className="bg-green-700 text-white px-5 py-2 rounded mt-4"
                    >
                        Reload Application
                    </button>

                </div>
            )
        }

        return this.props.children
    }
}

export default ErrorBoundary
