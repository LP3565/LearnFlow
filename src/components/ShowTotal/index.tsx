import { useTranslation } from 'react-i18next'

interface ShowTotalProps {
  total: number
  page: number
}

export const ShowTotal = ({ page, total }: ShowTotalProps) => {
  const { t } = useTranslation('common')

  return <span>{t('showTotal', { page: page, total: total })}</span>
}
