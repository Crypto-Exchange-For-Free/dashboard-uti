import styled from 'styled-components';

export enum AnnouncementSidebarKey {
  DEFAULT = 'default',
  NEW_LISTINGS = 'new-listings',
  EVENT_NEWS = 'event-news',
  MAINTENANCE_NEWS = 'maintenance-news',
  DELISTINGS = 'delistings',
}

export const languages = [
  { code: 'en', label: 'Add English' },
  { code: 'ko', label: 'Add Korean' },
  { code: 'zh', label: 'Add Chinese' },
];

export type LanguageCode = (typeof languages)[number]['code'];

export const AnnoucementCreateStyles = styled.div`
  .prev__announcement__list {
    display: flex;
    align-items: center;
    margin-bottom: 2rem;
    span {
      margin-left: 1.2rem;
      font-weight: bold;
    }
  }
  .rdw-editor-main {
    overflow: auto;
    box-sizing: border-box;
    border: 1px solid #9999;
    background-color: #fff;
    border-radius: 2px;
    height: 400px;
  }
`;

export const AnnoucementDetailStyles = styled.div`
  .prev__announcement__list {
    display: flex;
    align-items: center;
    margin-bottom: 2rem;
    span {
      margin-left: 1.2rem;
      font-weight: bold;
    }
  }
  .rdw-editor-main {
    overflow: auto;
    box-sizing: border-box;
    border: 3px solid #9999;
    border-radius: 2px;
    height: 400px;
    background-color: #fff;
  }
`;

export const layout = {
  labelCol: {
    span: 4,
  },
  wrapperCol: {
    span: 16,
  },
};
export const templateAnnouncement = {
  [AnnouncementSidebarKey.NEW_LISTINGS]: [
    {
      language: 'en',
      headline: '[MecaCEX] Announces New Listing: {{tokenNameSymbol}}',
      description: '',
      body: `<p>We are excited to announce the listing of <strong>{{tokenNameSymbol}}</strong> on MecaCEX, one of the world's leading cryptocurrency exchanges. Starting from <strong>{{tradingStartDate}}</strong>, users will be able to trade <strong>{{tokenNameSymbol}}</strong> in the following trading pairs:</p>
             <ul>{{tradingPairs}}</ul>
             <p>&nbsp;</p>
             <p><span style="font-size: 16px;"><strong>Listing Schedule:</strong></span></p>
             <ul>
               <li>Deposits Open: {{depositsOpenDate}}</li>
               <li>Withdrawals Open: {{withdrawalsOpenDate}}</li>
               <li>Trading Starts: {{tradingStartDate}}</li>
             </ul>
             <p>&nbsp;</p>
             <p><strong>More Information:</strong> <a href="{{moreInfoUrl}}" target="_self">{{moreInfoUrl}}</a></p>
             <p>&nbsp;</p>
             <p>Enjoy trading on MecaCEX.</p>
             <p><strong>The MecaCEX Team</strong></p>
             <p>{{announcementDate}}</p>`,
    },
    {
      language: 'ko',
      headline: '[MecaCEX] 새로운 상장 발표: {{tokenNameSymbol}}',
      description: '',
      body: `<p>저희는 세계 최고의 암호화폐 거래소 중 하나인 MecaCEX에 <strong>{{tokenNameSymbol}}</strong>가 상장된다는 소식을 전하게 되어 매우 기쁩니다. <strong>{{tradingStartDate}}</strong>부터 사용자는 다음 거래 쌍으로 <strong>{{tokenNameSymbol}}</strong> 를 거래할 수 있습니다:</p>
             <ul>{{tradingPairs}}</ul>
             <p>&nbsp;</p>
             <p><span style="font-size: 16px;"><strong>상장 일정:</strong></span></p>
             <ul>
               <li>입금 오픈: {{depositsOpenDate}}</li>
               <li>출금 오픈: {{withdrawalsOpenDate}}</li>
               <li>거래 시작: {{tradingStartDate}}</li>
             </ul>
             <p>&nbsp;</p>
             <p><strong>더 많은 정보:</strong> <a href="{{moreInfoUrl}}" target="_self">{{moreInfoUrl}}</a></p>
             <p>&nbsp;</p>
             <p>MecaCEX에서 즐거운 거래 되시길 바랍니다.</p>
             <p><strong>MecaCEX 팀</strong></p>
             <p>{{announcementDate}}</p>`,
    },
    {
      language: 'zh',
      headline: '[MecaCEX] 宣布新上市：{{tokenNameSymbol}}',
      description: '',
      body: `<p>我们很高兴地宣布，<strong>{{tokenNameSymbol}}</strong> 将在全球领先的加密货币交易所之一 MecaCEX 上市。<strong>{{tradingStartDate}}</strong>起，用户可以使用以下交易对进行 <strong>{{tokenNameSymbol}}</strong> 交易：</p>
             <ul>{{tradingPairs}}</ul>
             <p>&nbsp;</p>
             <p><span style="font-size: 16px;"><strong>上市时间表:</strong></span></p>
             <ul>
               <li>开放存款：{{depositsOpenDate}}</li>
               <li>开放提币：{{withdrawalsOpenDate}}</li>
               <li>开始交易：{{tradingStartDate}}</li>
             </ul>
             <p>&nbsp;</p>
             <p><strong>更多信息:</strong> <a href="{{moreInfoUrl}}" target="_self">{{moreInfoUrl}}</a></p>
             <p>&nbsp;</p>
             <p>祝您在 MecaCEX 交易愉快。</p>
             <p><strong>MecaCEX 团队</strong></p>
             <p>{{announcementDate}}</p>`,
    },
  ],

  [AnnouncementSidebarKey.EVENT_NEWS]: [],

  [AnnouncementSidebarKey.MAINTENANCE_NEWS]: [
    {
      language: 'en',
      headline: '[MecaCEX] Scheduled Maintenance Notice: {{eventname}}',
      description: '',
      body: `<p>Our platform will undergo scheduled maintenance on <strong>{{maintenanceStartDate}}</strong> from <strong>{{maintenanceStartTime}} UTC</strong> to <strong>{{maintenanceEndTime}} UTC</strong>.</p>
             <p>&nbsp;</p>
             <p>During this time, <strong>trading services will be temporarily unavailable</strong>.</p>
             <p>&nbsp;</p>
             <p>We apologize for any inconvenience and appreciate your understanding.</p>
             <p>Stay tuned for updates!</p>
             <p>&nbsp;</p>
             <p><strong>The MecaCEX Team</strong></p>
             <p>{{announcementDate}}</p>`,
    },
    {
      language: 'ko',
      headline: '[MecaCEX] 정기 점검 안내: {{eventname}}',
      description: '',
      body: `<p>저희 플랫폼은 <strong>{{maintenanceStartDate}}</strong> 에 <strong>{{maintenanceStartTime}} UTC</strong> 부터 <strong>{{maintenanceEndTime}} UTC</strong> 까지 정기 점검을 진행합니다.</p>
             <p>&nbsp;</p>
             <p>이 기간 동안 <strong>거래 서비스가 일시적으로 중단됩니다</strong>.</p>
             <p>&nbsp;</p>
             <p>이용에 불편을 드려 죄송합니다. 여러분의 양해에 감사드립니다.</p>
             <p>업데이트를 기다려 주세요!</p>
             <p>&nbsp;</p>
             <p><strong>MecaCEX 팀</strong></p>
             <p>{{announcementDate}}</p>`,
    },
    {
      language: 'zh',
      headline: '[MecaCEX] 计划维护公告: {{eventname}}',
      description: '',
      body: `<p>我们的平台将在 <strong>{{maintenanceStartDate}}</strong> <strong>{{maintenanceStartTime}} UTC</strong> 至 <strong>{{maintenanceEndTime}} UTC</strong> 进行计划维护。</p>
             <p>&nbsp;</p>
             <p>在此期间，<strong>交易服务将暂时不可用</strong>。</p>
             <p>&nbsp;</p>
             <p>我们对任何不便深感抱歉，感谢您的理解</p>
             <p>请关注更新信息！</p>
             <p>&nbsp;</p>
             <p><strong>MecaCEX 团队</strong></p>
             <p>{{announcementDate}}</p>`,
    },
  ],

  [AnnouncementSidebarKey.DELISTINGS]: [
    {
      language: 'en',
      headline: '[MecaCEX] Delisting Notice: {{tokenNameSymbol}}',
      description: '',
      body: `<p>MecaCEX will remove the following spot trading pairs:</p>
             <ul>{{delistedPairs}}</ul>
             <p>&nbsp;</p>
             <p><strong>Delisting Date:</strong> {{delistingDate}} (UTC)</p>
             <p>Trading of {{tokenNameSymbol}} remains available through other pairs.</p>
             <p>&nbsp;</p>
             <p>Thank you for your support.</p>
             <p><strong>MecaCEX Team</strong></p>
             <p>{{announcementDate}}</p>`,
    },
    {
      language: 'ko',
      headline: '[MecaCEX] {{tokenNameSymbol}} 거래 페어 제거 공지',
      description: '',
      body: `<p>MecaCEX는 다음 스팟 거래 페어를 제거합니다:</p>
             <ul>{{delistedPairs}}</ul>
             <p>&nbsp;</p>
             <p><strong>제거 날짜:</strong> {{delistingDate}} (UTC)</p>
             <p>{{tokenNameSymbol}}의 거래는 다른 페어에서 계속 가능합니다.</p>
             <p>&nbsp;</p>
             <p>지속적인 지원에 감사드립니다.</p>
             <p><strong>MecaCEX 팀</strong></p>
             <p>{{announcementDate}}</p>`,
    },
    {
      language: 'zh',
      headline: '[MecaCEX] 下架公告: {{tokenNameSymbol}}',
      description: '',
      body: `<p>MecaCEX 将下架以下现货交易对：</p>
             <ul>{{delistedPairs}}</ul>
             <p>&nbsp;</p>
             <p><strong>下架时间:</strong> {{delistingDate}} (UTC)</p>
             <p>{{tokenNameSymbol}} 仍可通过其他交易对进行交易。</p>
             <p>&nbsp;</p>
             <p>感谢您的支持。</p>
             <p><strong>MecaCEX 团队</strong></p>
             <p>{{announcementDate}}</p>`,
    },
  ],

  [AnnouncementSidebarKey.DEFAULT]: [],
};
