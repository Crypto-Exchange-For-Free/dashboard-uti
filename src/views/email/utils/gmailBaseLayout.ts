export interface GmailLayoutOptions {
  bodyContent: string;
  bannerHeaderUrl?: string;
  bannerFooterUrl?: string;
}

export function gmailLayout(
  emailBody: string,
  bannerHeaderUrl?: string,
  bannerFooterUrl?: string
) {
  return `
  <div>
  <table width="600px" cellpadding="0" cellspacing="0" border="0" style="background-color:#f4f4f4;padding: 0;margin: 0 auto;">
      <tr>
        <td align="center">
          <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#ffffff;font-family:Arial, sans-serif;">
            ${
              bannerHeaderUrl
                ? `
            <!-- Header Banner -->
            <tr>
              <td align="center" style="padding: 10px 0;">
                <img src="${bannerHeaderUrl}" alt="MecaCEX Logo" width="100%" style="display:block; border-radius: 8px;">
              </td>
            </tr>
            `
                : ''
            }
  
            <!-- Body Content -->
            <tr>
              <td style="padding: 30px; color:#000000; font-size: 15px; line-height: 1.6;">
                ${emailBody}
              </td>
            </tr>
  
            ${
              bannerFooterUrl
                ? `
            <!-- Footer Banner -->
            <tr>
              <td align="center" style=" font-size:12px; color:#777;">
                <img src="${bannerFooterUrl}" width="100%" alt="MecaCEX Footer Logo" style="margin-top:10px;">
              </td>
            </tr>
            `
                : ''
            }
          </table>
        </td>
      </tr>
    </table>
  </div>
    
    `;
}
