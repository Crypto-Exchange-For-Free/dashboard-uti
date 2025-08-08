
import { AnnouncementNewListingContent } from '@/hooks/announcement/types/article/content';
import dayjs from 'dayjs';

export const mapTemplateNewListings = (
  header: string,
  template: string,
  values: AnnouncementNewListingContent
) => {
  const tokenNameSymbol = values.tokenNameSymbol || '';
  const tokenSymbol = tokenNameSymbol.includes(' ') ? tokenNameSymbol.split(' ')[1] : '';

  const headerTemplate = header.replace('{{tokenNameSymbol}}', tokenNameSymbol);

  const tradingPairsList = values.tradingPairs
    ? values.tradingPairs.split(',').map(pair => `<li>${pair.trim()}</li>`).join('')
    : '';

  const bodyTemplate = template
    .replace('{{tokenNameSymbol}}', tokenNameSymbol)
    .replace('{{tokenNameSymbol}}', tokenNameSymbol)
    .replace('{{tokenNameSymbol}}', tokenNameSymbol)
    .replace('{{tokenSymbol}}', tokenSymbol)
    .replace(
      '{{tradingStartDate}}',
      values.tradingStartDate ? dayjs(values.tradingStartDate).format('YYYY-MM-DD') : ''
    )
    .replace(
        '{{tradingStartDate}}',
        values.tradingStartDate ? dayjs(values.tradingStartDate).format('YYYY-MM-DD') : ''
      )
    .replace('{{tradingPairs}}', tradingPairsList)
    .replace(
      '{{depositsOpenDate}}',
      values.depositsOpenDate ? dayjs(values.depositsOpenDate).format('YYYY-MM-DD') : ''
    )
    .replace(
      '{{withdrawalsOpenDate}}',
      values.withdrawalsOpenDate ? dayjs(values.withdrawalsOpenDate).format('YYYY-MM-DD') : ''
    )
    .replace('{{moreInfoUrl}}', values.moreInfoUrl || '')
    .replace('{{moreInfoUrl}}', values.moreInfoUrl || '')
    .replace(
      '{{announcementDate}}',
      values.announcementDate ? dayjs(values.announcementDate).format('YYYY-MM-DD') : ''
    );

  return {
    header: headerTemplate,
    body: bodyTemplate,
  };
};
