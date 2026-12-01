import type { defineConfig } from '@umijs/max'

export default {
  define: {
    'process.env': {
      UMI_ENV: 'localDeploy',
      HOST_API_URL: 'http://localhost:3000/'
    }
  }
} satisfies Parameters<typeof defineConfig>[0]
