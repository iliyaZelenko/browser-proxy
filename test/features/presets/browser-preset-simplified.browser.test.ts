import { test, expect } from '../../playwright.extend'

test('intercepts and mocks a fetch request using simplified API', async ({ loadExample, page }) => {
  await loadExample(require.resolve('./browser-preset-simplified.runtime.js'))

  // Perform a fetch request.
  const response = await page.evaluate(() => {
    return fetch('http://localhost:3001/resource').then(async (response) => {
      return {
        status: response.status,
        statusText: response.statusText,
        text: await response.text(),
      }
    })
  })

  expect(response.status).toBe(200)
  expect(response.text).toBe('mocked with simplified API')
})

test('intercepts and mocks an XMLHttpRequest using simplified API', async ({
  loadExample,
  callXMLHttpRequest,
}) => {
  await loadExample(require.resolve('./browser-preset-simplified.runtime.js'))

  const [request, response] = await callXMLHttpRequest({
    method: 'GET',
    url: 'http://localhost:3001/resource',
  })

  expect(request.method).toBe('GET')
  expect(request.url).toBe('http://localhost:3001/resource')

  expect(response.status).toBe(200)
  expect(response.body).toBe('mocked with simplified API')
})

test('multiple simplified interceptors can work together', async ({ loadExample, page }) => {
  await loadExample(require.resolve('./browser-preset-simplified.runtime.js'))

  // Verify multiple requests work
  const responses = await page.evaluate(async () => {
    const response1 = await fetch('http://localhost:3001/resource1')
    const response2 = await fetch('http://localhost:3001/resource2')
    
    return [
      { text: await response1.text(), status: response1.status },
      { text: await response2.text(), status: response2.status }
    ]
  })

  expect(responses[0].status).toBe(200)
  expect(responses[0].text).toBe('mocked with simplified API')
  expect(responses[1].status).toBe(200)
  expect(responses[1].text).toBe('mocked with simplified API')
})