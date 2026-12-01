import { defineConfig } from '@umijs/max'
import type WebpackChain from '@umijs/bundler-webpack/compiled/webpack-5-chain'
import { routes } from './src/routes'

const compressionPlugin = require('compression-webpack-plugin')
const productionGzipExtensions =
  /\.(ts|tsx|less|js|css|json|txt|html|ico|svg|wav)(\?.*)?$/i

const companyName = '深圳市深空起源科技有限公司'
const siteTitle = `${companyName}｜定制软件开发与具身智能`
const siteDescription = `${companyName}提供定制软件、网站、App 和小程序开发，并聚焦具身智能、人形机器人与智能装备研发。`
const topics = [
  '定制软件开发',
  '网站开发',
  'App 开发',
  '小程序开发',
  '具身智能',
  '人形机器人',
  '智能装备'
]
const shareImage = '/assets/img/tech/tech-ai-lab.jpg'

export default defineConfig({
  hash: true,
  title: siteTitle,
  favicons: ['/assets/img/icon/sky-origin-logo-icon.png'],

  metas: [
    { name: 'description', content: siteDescription },
    { name: 'keywords', content: topics.join(', ') },
    { name: 'author', content: companyName },
    { property: 'og:type', content: 'website' },
    { property: 'og:site_name', content: '深空起源' },
    { property: 'og:title', content: siteTitle },
    { property: 'og:description', content: siteDescription },
    { property: 'og:image', content: shareImage },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: siteTitle },
    { name: 'twitter:description', content: siteDescription },
    { name: 'twitter:image', content: shareImage }
  ],

  headScripts: [
    {
      type: 'application/ld+json',
      content: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: companyName,
        alternateName: '深空起源',
        description: siteDescription,
        email: '1260213657@qq.com',
        telephone: '13066969681',
        areaServed: 'CN',
        knowsAbout: topics
      })
    }
  ],

  publicPath: '/',
  history: { type: 'browser' },
  locale: {
    default: 'en-US',
    antd: true,
    baseNavigator: true,
    baseSeparator: '-'
  },

  chainWebpack: (config: WebpackChain) => {
    config.merge({
      optimization: {
        splitChunks: {
          minSize: 30000,
          maxSize: 0,
          minChunks: 1,
          maxAsyncRequests: 5,
          maxInitialRequests: 3,
          automaticNameDelimiter: '~',
          cacheGroups: {
            react: {
              name: 'react',
              priority: 20,
              test: /[\\/]node_modules[\\/](react|react-dom|react-dom-router|react-dnd|react-adsense|react-countup|react-dnd-html5-backend|react-helmet|react-perfect-scrollbar|react-scripts|react-sortable-hoc|recoil|react-quill|lodash|lodash-decorators|redux-saga|re-select|dva|moment|echarts|dayjs|jspdf|html2canvas)[\\/]/
            },
            antd: {
              name: 'antd',
              priority: 20,
              test: /[\\/]node_modules[\\/](antd|@ant-design\/icons|@ant-design\/compatible)[\\/]/
            },
            vendor: {
              name: 'vendors',
              test(resource: any) {
                return /[\\/]node_modules[\\/]/.test(resource)
              },
              priority: 10
            },
            async: {
              chunks: 'async',
              minChunks: 2,
              name: 'async',
              maxInitialRequests: 1,
              minSize: 0,
              priority: 5,
              reuseExistingChunk: true
            },
            default: {
              minChunks: 2,
              priority: -20,
              reuseExistingChunk: true
            }
          }
        }
      }
    })

    // 开启前端Gzip压缩
    if (process.env.NODE_ENV === 'production') {
      config.plugin('compression-webpack-plugins').use(compressionPlugin, [
        {
          filename: '[path][base].gz',
          algorithm: 'gzip',
          minRatio: 0.8,
          test: productionGzipExtensions,
          threshold: 10240,
          deleteOriginalAssets: false
        }
      ])
    }
  },
  access: {},
  model: {},
  initialState: {},
  request: {},
  layout: false,
  routes: [...routes],
  npmClient: 'npm',
  define: {
    'process.env.UMI_ENV': process.env.UMI_ENV,
    'process.env.WEBSITE_API_URL': process.env.WEBSITE_API_URL || ''
  }
})
