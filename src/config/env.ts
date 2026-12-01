interface IEnv {
  HOST_API_URL: string
  UMI_ENV: string
}

const buildEnv = (): IEnv => {
  const umiEnv = process.env.UMI_ENV || 'production'
  const local = umiEnv === 'develop' || umiEnv === 'localDeploy'
  const apiUrl =
    process.env.WEBSITE_API_URL ||
    (local ? 'http://localhost:3000/' : 'https://api.deepseaspace.com/')

  return {
    UMI_ENV: umiEnv,
    HOST_API_URL: apiUrl.replace(/\/?$/, '/')
  }
}

const env: IEnv = buildEnv()

export { env }
export type { IEnv }
