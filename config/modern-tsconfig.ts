import { posix } from 'node:path'
import type { IApi } from '@umijs/preset-umi'

// 在 Umi 生成配置时迁移已弃用的选项，并让路径别名继续相对于生成目录解析。
export default (api: IApi) => {
  api.modifyTSConfig((config) => {
    const { baseUrl, paths, ...options } = config.compilerOptions

    config.compilerOptions = {
      ...options,
      moduleResolution: 'bundler',
      paths: Object.fromEntries(
        Object.entries(paths as Record<string, string[]>).map(
          ([key, targets]) => [
            key,
            targets.map((target) =>
              target.startsWith('.') || posix.isAbsolute(target)
                ? target
                : posix.join(baseUrl, target)
            )
          ]
        )
      )
    }

    return config
  })
}
