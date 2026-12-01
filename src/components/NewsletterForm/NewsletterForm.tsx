import { Button, Input, message } from 'antd'
import { useIntl } from '@umijs/max'
import { useState, type FormEvent } from 'react'
import { contactService } from '@/pages/contact/services'

interface Props {
  formClassName?: string
  inputClassName?: string
  buttonClassName?: string
  block?: boolean
}

const NewsletterForm = ({
  formClassName,
  inputClassName,
  buttonClassName,
  block
}: Props) => {
  const intl = useIntl()
  const [email, setEmail] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const label = intl.formatMessage({ id: 'footer.enterEmail' })

  // 登记订阅邮箱，并按接口结果提示访客。
  const submit = async (event: FormEvent) => {
    event.preventDefault()
    if (submitting) return

    setSubmitting(true)
    try {
      await contactService.subscribe({ email: email.trim() })

      setEmail('')
      message.success(intl.formatMessage({ id: 'contact.subscriptionSaved' }))
    } catch {
      message.error(intl.formatMessage({ id: 'contact.submissionFailed' }))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form className={formClassName} onSubmit={submit}>
      <Input
        type="email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        required
        maxLength={254}
        aria-label={label}
        placeholder={label}
        className={inputClassName}
      />
      <Button
        type="primary"
        htmlType="submit"
        className={buttonClassName}
        loading={submitting}
        block={block}
      >
        {intl.formatMessage({ id: 'common.subscribe' })}
      </Button>
    </form>
  )
}

export default NewsletterForm
