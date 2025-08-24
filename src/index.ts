export * from './glossary'
export * from './Interceptor'
export * from './BatchInterceptor'

/* Browser interceptors */
export { FetchInterceptor } from './interceptors/fetch'
export { XMLHttpRequestInterceptor } from './interceptors/XMLHttpRequest'
export { WebSocketInterceptor } from './interceptors/WebSocket'

/* Browser preset */
export { default as browserInterceptors } from './presets/browser'

/* Utils */
export { createRequestId } from './createRequestId'
export { getCleanUrl } from './utils/getCleanUrl'
export { encodeBuffer, decodeBuffer } from './utils/bufferUtils'
export { FetchResponse } from './utils/fetchUtils'
export { getRawRequest } from './getRawRequest'

/* Simplified Browser API */
import { BatchInterceptor } from './BatchInterceptor'
import browserInterceptors from './presets/browser'

/**
 * Creates a pre-configured browser interceptor that captures both fetch and XMLHttpRequest.
 * This is the recommended way to intercept requests in the browser.
 * 
 * @example
 * ```typescript
 * import { createBrowserInterceptor } from '@mswjs/browser-interceptors'
 * 
 * const interceptor = createBrowserInterceptor()
 * interceptor.apply()
 * 
 * interceptor.on('request', ({ request, controller }) => {
 *   console.log('Intercepted request:', request.url)
 *   // Optionally respond with a mock
 *   controller.respondWith(new Response('Mock response'))
 * })
 * ```
 */
export function createBrowserInterceptor(name: string = 'browser-interceptor') {
  return new BatchInterceptor({
    name,
    interceptors: browserInterceptors,
  })
}
