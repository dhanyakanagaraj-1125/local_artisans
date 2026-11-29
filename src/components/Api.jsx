
import axios from 'axios'

const allowedDomain = "https://jsonplaceholder.typicode.com"

const api = axios.create({
    baseURL: allowedDomain
})

// Domain Whitelisting
api.interceptors.request.use((config) => {

    const url = new URL(config.url, config.baseURL)

    if (
        url.origin !== allowedDomain ||
        url.protocol !== 'https:'
    ) {
        throw new Error("Request to unallowed domain")
    }

    return config
})

export default api
