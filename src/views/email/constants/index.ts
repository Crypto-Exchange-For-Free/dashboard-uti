import moment from 'moment';
import { gmailLayout } from '../utils/gmailBaseLayout';

export enum AnnouncementEmailKey {
  DEFAULT = 'default',
  NEW_LISTINGS = 'new-listings',
  EVENT_NEWS = 'event-news',
  MAINTENANCE_NEWS = 'maintenance-news',
  DELISTINGS = 'delistings',
}

// Common interface for all email types
export interface CommonAnnouncementEmail {
  bannerHeaderUrl?: string;
  bannerFooterUrl?: string;
}

// Type-specific email interfaces
export interface AnnouncementEmailNewListing extends CommonAnnouncementEmail {
  tokenNameSymbol: string;
  tradingStartDate: string;
  tradingPairsRaw: string;
  depositsOpenDate: string;
  withdrawalsOpenDate: string;
  moreInfoUrl: string;
  bannerUrl: string;
  announcementDate: string;

  // sosial media links
  projectWebsite?: string;
  telegramLink?: string;
  discordLink?: string;
}

// Map of all email types and their content structures
export type AnnouncementEmailMap = {
  [AnnouncementEmailKey.NEW_LISTINGS]: AnnouncementEmailNewListing;
};

// Email formatter functions
// These functions convert the structured data into HTML content
const formatNewListingEmail = ({
  tokenNameSymbol,
  tradingStartDate,
  tradingPairsRaw,
  depositsOpenDate,
  withdrawalsOpenDate,
  moreInfoUrl,
  announcementDate,
  bannerFooterUrl = '',
  bannerHeaderUrl = '',
  bannerUrl = '',
  projectWebsite,
  telegramLink,
  discordLink,
}: AnnouncementEmailNewListing) => {
  const tradingPairsFormatted = tradingPairsRaw
    .split(',')
    .map((pair) => pair.trim())
    .map((pair) => `<li>${pair}</li>`)
    .join('');

  const bannerImageBlock = bannerUrl
    ? `<div style="margin-bottom: 24px;"><img src="${bannerUrl}" alt="Banner" style="width: 100%; max-width: 600px; border-radius: 8px; display: block; margin: 0 auto;" /></div>`
    : '';

  const socialLinksBlock = [projectWebsite, telegramLink, discordLink].some(
    Boolean
  )
    ? `
    <div style="margin-top: 40px;">
      <p style="font-size: 18px; font-weight: bold; margin-bottom: 12px;">Join Our Community</p>
      <ul style="list-style-type: none; padding: 0; margin: 0;">
        ${
          projectWebsite
            ? `<li style="margin-bottom: 8px;"><strong>Website:</strong> <a href="${projectWebsite}" style="color: rgb(58, 204, 138); text-decoration: none;" target="_blank">${projectWebsite}</a></li>`
            : ''
        }
        ${
          telegramLink
            ? `<li style="margin-bottom: 8px;"><strong>Telegram:</strong> <a href="${telegramLink}" style="color: rgb(58, 204, 138); text-decoration: none;" target="_blank">${telegramLink}</a></li>`
            : ''
        }
        ${
          discordLink
            ? `<li style="margin-bottom: 8px;"><strong>Discord:</strong> <a href="${discordLink}" style="color: rgb(58, 204, 138); text-decoration: none;" target="_blank">${discordLink}</a></li>`
            : ''
        }
      </ul>
    </div>
    `
    : '';

  const emailBody = `
    ${bannerImageBlock}

    <p style="font-size: 16px; line-height: 1.6;">
      We are excited to announce the listing of <strong style="color: rgb(58, 204, 138);">${tokenNameSymbol}</strong> on <strong>MecaCEX</strong>, one of the world's leading cryptocurrency exchanges. 
    </p>

    <p style="font-size: 16px; line-height: 1.6; margin-top: 20px;">
      Starting from <strong>${tradingStartDate}</strong>, users will be able to trade <strong>${tokenNameSymbol}</strong> in the following trading pairs:
    </p>

    <ul style="padding-left: 20px; margin-top: 12px; margin-bottom: 24px;">
      ${tradingPairsFormatted}
    </ul>

    <p style="font-size: 18px; font-weight: bold; margin-top: 30px; margin-bottom: 12px;">Listing Schedule</p>
    <ul style="padding-left: 20px; margin-bottom: 24px; background-color: rgb(140 230 189); border-radius: 4px; padding: 10px;">
      <li><strong>Deposits Open:</strong> ${depositsOpenDate}</li>
      <li><strong>Withdrawals Open:</strong> ${withdrawalsOpenDate}</li>
      <li><strong>Trading Starts:</strong> ${tradingStartDate}</li>
    </ul>

    <p style="font-size: 16px; margin-bottom: 24px;">
      <strong>More Information:</strong> 
      <a href="${moreInfoUrl}" style="color: rgb(58, 204, 138); text-decoration: none;" target="_blank">
        ${moreInfoUrl}
      </a>
    </p>

    ${socialLinksBlock}

    <p style="font-size: 16px; margin-top: 40px;">
      Thank you for your support. We look forward to your participation in the new listing event.
    </p>

    <p style="font-size: 16px; font-weight: bold; margin-top: 20px;">The MecaCEX Team</p>

    <p style="color: #888888; font-size: 13px; margin-top: 30px; font-weight: 800;">${announcementDate}</p>
  `;

  return gmailLayout(emailBody, bannerHeaderUrl, bannerFooterUrl);
};

export const initEmailNewListingContent: AnnouncementEmailNewListing = {
  tokenNameSymbol: '',
  tradingStartDate: moment().format('YYYY-MM-DD'),
  tradingPairsRaw: '',
  depositsOpenDate: moment().format('YYYY-MM-DD'),
  withdrawalsOpenDate: moment().format('YYYY-MM-DD'),
  moreInfoUrl: '',
  announcementDate: moment().format('YYYY-MM-DD'),
  bannerHeaderUrl: '',
  bannerFooterUrl: '',
  bannerUrl: '',
  // New fields
  projectWebsite: '',
  telegramLink: '',
  discordLink: '',
};

// Add more initial content objects as needed
// export const initEmailMaintenanceContent: AnnouncementEmailMaintenanceNotice = { ... };

// Map of email formatters - this connects each email type to its HTML generator function
export const announcementEmailBodies: {
  [K in keyof AnnouncementEmailMap]?: (
    content: AnnouncementEmailMap[K]
  ) => string;
} = {
  [AnnouncementEmailKey.NEW_LISTINGS]: formatNewListingEmail,
  // Add more formatters here as you add new email types
  // [AnnouncementEmailKey.MAINTENANCE]: formatMaintenanceEmail,
};
