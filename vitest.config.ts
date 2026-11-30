import { defineConfig } from 'vitest/config'

// Logic tests only (algorithms, content integrity) – no DOM needed.
export default defineConfig({
  test: {
    include: ['src/**/*.test.ts'],
    environment: 'node',
  },
})
