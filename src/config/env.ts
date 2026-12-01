import develop from '../../.umirc.develop'
import localDeploy from '../../.umirc.local-deploy'
import production from '../../.umirc.production'
import stage from '../../.umirc.stage'
import uat from '../../.umirc.uat'

interface IEnv {
  HOST_API_URL: string
  UMI_ENV: string
}

const configMap = {
  develop,
  stage,
  uat,
  production,
  'local-deploy': localDeploy
}

// 按构建环境选择对应的 Umi 配置，未指定时使用生产配置。
const buildEnv = (): IEnv => {
  const mode = process.env.UMI_ENV as keyof typeof configMap
  const config = configMap[mode] ?? production
  const values = config.define?.['process.env']

  if (!values?.HOST_API_URL) {
    throw new Error('当前环境的 .umirc 配置缺少 HOST_API_URL')
  }

  const { UMI_ENV, HOST_API_URL } = values

  return {
    UMI_ENV,
    HOST_API_URL: HOST_API_URL.replace(/\/?$/, '/')
  }
}

const env: IEnv = buildEnv()

export { env }
export type { IEnv }
