import { websiteApi } from '@/utils/websiteApi'
import { IContactFormParams, ISubscribeParams } from '../types/contact'

/**
 * Contact 服务接口
 */
export default {
  /**
   * 提交联系表单
   */
  submitForm(params: IContactFormParams) {
    return websiteApi<void>('contact/messages', {
      method: 'POST',
      data: params
    })
  },

  /**
   * 订阅邮件
   */
  subscribe(params: ISubscribeParams) {
    return websiteApi<void>('contact/subscriptions', {
      method: 'POST',
      data: params
    })
  }
}
