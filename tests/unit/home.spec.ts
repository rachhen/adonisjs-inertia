import { test } from '@japa/runner'

test.group('Home', () => {
  test('example test', async ({ assert }) => {
    assert.equal(1, 1)
  })
})
