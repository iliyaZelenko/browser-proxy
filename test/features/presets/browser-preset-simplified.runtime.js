import { createBrowserInterceptor } from '@mswjs/browser-interceptors'

// Use the new simplified API
const interceptor = createBrowserInterceptor('simplified-browser-interceptor')

interceptor.apply()

interceptor.on('request', async ({ request, requestId, controller }) => {
  window.dispatchEvent(
    new CustomEvent('resolver', {
      detail: {
        id: requestId,
        method: request.method,
        url: request.url,
        headers: Object.fromEntries(request.headers.entries()),
        credentials: request.credentials,
        body: await request.clone().text(),
      },
    })
  )

  controller.respondWith(new Response('mocked with simplified API'))
})