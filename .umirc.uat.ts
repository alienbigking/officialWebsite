import type { defineConfig } from '@umijs/max'

export default {
  define: {
    'process.env': {
      UMI_ENV: 'uat',
      HOST_API_URL: 'https://api.deepseaspace.com/'
    }
  }
} satisfies Parameters<typeof defineConfig>[0]
