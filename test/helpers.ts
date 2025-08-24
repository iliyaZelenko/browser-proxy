import { RequestHandler } from 'express'

export const REQUEST_ID_REGEXP = /^\w{9,}$/

export function sleep(duration: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, duration)
  })
}

export function readStreamToString(stream: ReadableStream): Promise<string> {
  return new Promise(async (resolve, reject) => {
    try {
      const reader = stream.getReader()
      let text = ''

      while (true) {
        const { done, value } = await reader.read()

        if (done) {
          break
        }

        text += new TextDecoder().decode(value)
      }

      resolve(text)
    } catch (error) {
      reject(error)
    }
  })
}

export function getIncomingMessageBodyBrowser(body: ReadableStream): Promise<string> {
  return readStreamToString(body)
}

export function isomorphicBtoa(text: string): string {
  return btoa(text)
}

export function isomorphicAtob(text: string): string {
  return atob(text)
}

export function readBlobToString(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.addEventListener('load', () => {
      resolve(reader.result as string)
    })
    reader.addEventListener('error', reject)
    reader.readAsText(blob)
  })
}

// Alias for compatibility
export const readBlob = readBlobToString

export function createXMLHttpRequest(
  middleware: (req: XMLHttpRequest) => void
): Promise<XMLHttpRequest> {
  const request = new XMLHttpRequest()
  middleware(request)

  if (request.readyState < 1) {
    throw new Error(
      'Failed to create an XMLHttpRequest. Did you forget to call `.open()` in the middleware function?'
    )
  }

  return new Promise((resolve, reject) => {
    request.addEventListener('loadend', () => {
      resolve(request)
    })
    request.addEventListener('abort', (error) => {
      reject(error)
    })
  })
}

export interface XMLHttpResponse {
  status: number
  statusText: string
  headers: string
  body: string
}

export interface BrowserXMLHttpRequestInit {
  method: string
  url: string
  headers?: Record<string, string>
  body?: string
  withCredentials?: boolean
  async?: boolean
}

export const useCors: RequestHandler = (_req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader(
    'Access-Control-Allow-Headers',
    'Origin, X-Requested-With, Content-Type, Accept, Authorization, Cache-Control'
  )
  res.setHeader(
    'Access-Control-Allow-Methods',
    'GET, POST, OPTIONS, PUT, DELETE'
  )
  next()
}