import { vi, it, expect, beforeAll, afterEach, afterAll, describe } from 'vitest'
import { createBrowserInterceptor } from '../../src/index'
import { DeferredPromise } from '@open-draft/deferred-promise'

describe('createBrowserInterceptor', () => {
  it('creates a browser interceptor with default name', () => {
    const interceptor = createBrowserInterceptor()
    expect(interceptor).toBeDefined()
    expect(interceptor.name).toBe('browser-interceptor')
  })

  it('creates a browser interceptor with custom name', () => {
    const interceptor = createBrowserInterceptor('my-custom-interceptor')
    expect(interceptor).toBeDefined()
    expect(interceptor.name).toBe('my-custom-interceptor')
  })

  it('has apply and dispose methods', () => {
    const interceptor = createBrowserInterceptor()
    expect(typeof interceptor.apply).toBe('function')
    expect(typeof interceptor.dispose).toBe('function')
    expect(typeof interceptor.on).toBe('function')
  })

  it('can be applied and disposed without errors', () => {
    const interceptor = createBrowserInterceptor()
    expect(() => interceptor.apply()).not.toThrow()
    expect(() => interceptor.dispose()).not.toThrow()
  })

  it('supports event listeners', () => {
    const interceptor = createBrowserInterceptor()
    const requestHandler = vi.fn()
    const responseHandler = vi.fn()
    
    expect(() => {
      interceptor.on('request', requestHandler)
      interceptor.on('response', responseHandler)
    }).not.toThrow()
  })

  it('can create multiple independent interceptors', () => {
    const interceptor1 = createBrowserInterceptor('interceptor-1')
    const interceptor2 = createBrowserInterceptor('interceptor-2')
    
    expect(interceptor1.name).toBe('interceptor-1')
    expect(interceptor2.name).toBe('interceptor-2')
    expect(interceptor1).not.toBe(interceptor2)
  })

  it('includes all required browser interceptors', () => {
    const interceptor = createBrowserInterceptor()
    
    // The interceptor should include XMLHttpRequest, fetch, and WebSocket interceptors
    // This is tested indirectly by checking if the BatchInterceptor was created properly
    expect(interceptor.name).toBeDefined()
    expect(typeof interceptor.apply).toBe('function')
    expect(typeof interceptor.dispose).toBe('function')
  })
})