import { CopyOutlined } from '@ant-design/icons'
import { useIntl } from '@umijs/max'
import { message } from 'antd'
import styles from './CopyContact.less'

const CopyContact = ({ value }: { value: string }) => {
  const intl = useIntl()
  const label = intl.formatMessage({ id: 'common.copyContact' }, { value })

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value)

      message.success(intl.formatMessage({ id: 'common.copyContactSuccess' }))
    } catch {
      message.error(
        intl.formatMessage({ id: 'common.copyContactError' }, { value })
      )
    }
  }

  return (
    <button
      type="button"
      className={styles.copyContact}
      title={label}
      aria-label={label}
      onClick={handleCopy}
    >
      <span>{value}</span>
      <CopyOutlined aria-hidden="true" />
    </button>
  )
}

export default CopyContact
