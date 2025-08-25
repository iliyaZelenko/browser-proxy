[![Latest version](https://img.shields.io/npm/v/@mswjs/browser-interceptors.svg)](https://www.npmjs.com/package/@mswjs/browser-interceptors)

# `@mswjs/browser-interceptors`

Lightweight browser-only HTTP/HTTPS/XHR/fetch/WebSocket request interception library.

This library supports intercepting the following browser APIs:

- **fetch** - Modern Fetch API requests
- **XMLHttpRequest** - Traditional XHR requests  
- **WebSocket** - WebSocket connections

## Why Browser-Only?

This is a streamlined, browser-focused version of `@mswjs/interceptors` that removes all Node.js specific code for a lighter, simpler developer experience. Perfect for browser testing, request mocking, and network monitoring in web applications.

## Installation

```bash
npm install @mswjs/browser-interceptors
```

## Quick Start

### Simple API (Recommended)

```typescript
import { createBrowserInterceptor } from '@mswjs/browser-interceptors'

// Create a pre-configured interceptor for browser use
const interceptor = createBrowserInterceptor()

// Start intercepting requests
interceptor.apply()

// Listen for requests
interceptor.on('request', ({ request, controller }) => {
  console.log('Intercepted:', request.method, request.url)
  
  // Optionally mock the response
  if (request.url.includes('/api/users')) {
    controller.respondWith(
      new Response(JSON.stringify([{ id: 1, name: 'John' }]), {
        status: 200,
        headers: { 'Content-Type': 'application/json' }
      })
    )
  }
})

// Clean up when done
// interceptor.dispose()
```

### Advanced API

```typescript
import { 
  BatchInterceptor, 
  FetchInterceptor, 
  XMLHttpRequestInterceptor 
} from '@mswjs/browser-interceptors'

// Create custom interceptor configuration
const interceptor = new BatchInterceptor({
  name: 'my-custom-interceptor',
  interceptors: [
    new FetchInterceptor(),
    new XMLHttpRequestInterceptor(),
  ],
})

interceptor.apply()

interceptor.on('request', ({ request, controller }) => {
  // Your request handling logic
})
```

### Using Browser Preset

```typescript
import { BatchInterceptor, browserInterceptors } from '@mswjs/browser-interceptors'

const interceptor = new BatchInterceptor({
  name: 'my-interceptor',
  interceptors: browserInterceptors, // Includes fetch + XMLHttpRequest
})

interceptor.apply()
interceptor.on('request', listener)
```

## API Reference

### `createBrowserInterceptor(name?)`

Creates a pre-configured interceptor that captures both fetch and XMLHttpRequest.

**Parameters:**
- `name` (optional): String identifier for the interceptor (default: 'browser-interceptor')

**Returns:** `BatchInterceptor` instance

### Request Event

The `request` event provides access to the intercepted request and allows you to mock responses:

```typescript
interceptor.on('request', ({ request, requestId, controller }) => {
  // request: Request - Fetch API Request object
  // requestId: string - Unique identifier for this request
  // controller: RequestController - Control request/response behavior
})
```

### Response Mocking

```typescript
interceptor.on('request', ({ request, controller }) => {
  // Mock with a Response object
  controller.respondWith(new Response('Hello World'))
  
  // Mock with response options
  controller.respondWith(new Response('{"status":"ok"}', {
    status: 200,
    statusText: 'OK',
    headers: {
      'Content-Type': 'application/json',
    }
  }))
  
  // Let the request proceed normally (don't call respondWith)
})
```

## Individual Interceptors

### FetchInterceptor

Intercepts `fetch()` requests:

```typescript
import { FetchInterceptor } from '@mswjs/browser-interceptors/fetch'

const fetchInterceptor = new FetchInterceptor()
fetchInterceptor.apply()

fetchInterceptor.on('request', ({ request, controller }) => {
  // Handle fetch requests
})
```

### XMLHttpRequestInterceptor

Intercepts XMLHttpRequest requests:

```typescript
import { XMLHttpRequestInterceptor } from '@mswjs/browser-interceptors/XMLHttpRequest'

const xhrInterceptor = new XMLHttpRequestInterceptor()
xhrInterceptor.apply()

xhrInterceptor.on('request', ({ request, controller }) => {
  // Handle XHR requests
})
```

### WebSocketInterceptor

Intercepts WebSocket connections:

```typescript
import { WebSocketInterceptor } from '@mswjs/browser-interceptors/WebSocket'

const wsInterceptor = new WebSocketInterceptor()
wsInterceptor.apply()

wsInterceptor.on('connection', ({ client, server, info }) => {
  // Handle WebSocket connections
})
```

## Request Modification

Request headers can be modified in the request listener:

```typescript
interceptor.on('request', ({ request }) => {
  request.headers.set('Authorization', 'Bearer token')
  request.headers.set('X-Custom-Header', 'value')
})
```

> **Note:** Request bodies and other properties are readonly to maintain compatibility with the Fetch API specification.

## TypeScript Support

This library is written in TypeScript and provides full type definitions:

```typescript
import { 
  createBrowserInterceptor,
  HttpRequestEventMap,
  RequestHandler 
} from '@mswjs/browser-interceptors'

const interceptor = createBrowserInterceptor()

const requestHandler: RequestHandler = ({ request, controller }) => {
  // Fully typed request and controller objects
  console.log(request.url) // string
  controller.respondWith(new Response()) // type-safe
}

interceptor.on('request', requestHandler)
```

## Browser Compatibility

This library works in all modern browsers that support:

- **Fetch API** (Chrome 42+, Firefox 39+, Safari 10+)
- **XMLHttpRequest** (All browsers)
- **WebSocket** (Chrome 4+, Firefox 4+, Safari 5+)
- **Proxy** (Chrome 49+, Firefox 18+, Safari 10+)

For older browsers, consider using polyfills for missing features.

## Migrating from @mswjs/interceptors

If you're currently using the dual-target `@mswjs/interceptors`, here's how to migrate:

**Before:**
```typescript
import { BatchInterceptor } from '@mswjs/interceptors'
import browserInterceptors from '@mswjs/interceptors/presets/browser'

const interceptor = new BatchInterceptor({
  name: 'my-interceptor',
  interceptors: browserInterceptors,
})
```

**After (Simple):**
```typescript
import { createBrowserInterceptor } from '@mswjs/browser-interceptors'

const interceptor = createBrowserInterceptor('my-interceptor')
```

**After (Advanced):**
```typescript
import { BatchInterceptor, browserInterceptors } from '@mswjs/browser-interceptors'

const interceptor = new BatchInterceptor({
  name: 'my-interceptor',
  interceptors: browserInterceptors,
})
```

## What's Different from @mswjs/interceptors

- ✅ **Smaller bundle size** - No Node.js code
- ✅ **Simplified API** - `createBrowserInterceptor()` helper
- ✅ **Browser-focused** - Only browser APIs supported
- ✅ **Same core functionality** - All browser interception features preserved
- ❌ **No Node.js support** - Use original `@mswjs/interceptors` for Node.js

## Contributing

This library follows the same architecture and patterns as `@mswjs/interceptors`. Contributions are welcome!

## License

MIT

## Credits

This library is based on [`@mswjs/interceptors`](https://github.com/mswjs/interceptors) by [Artem Zakharchenko](https://github.com/kettanaito) and the MSW team.