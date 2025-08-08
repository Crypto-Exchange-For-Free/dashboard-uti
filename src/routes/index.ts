import { MdAttachMoney, MdManageHistory, MdOutlinePersonOff, MdPeopleOutline, MdOutlineNotificationAdd, MdDashboard, MdList, MdCreateNewFolder, MdRemove } from 'react-icons/md';
import { GrAnnounce, GrArticle } from 'react-icons/gr';
import { GiChampions, GiTatteredBanner } from 'react-icons/gi';
import { APP_BASE_URL } from '@/constants';
import { BiMailSend, BiSolidTimer, BiTag, BiWallet } from 'react-icons/bi';
import { MdOutlineSendToMobile } from "react-icons/md";
import { CiBoxList } from "react-icons/ci";
import { FaBell, FaRobot, FaTasks, FaWpforms, FaList, FaEnvelope } from "react-icons/fa";
import { CiViewList } from "react-icons/ci";
import { LuNetwork } from "react-icons/lu";
import { TfiAnnouncement } from "react-icons/tfi";

import {
  BsFilePersonFill,
  BsFillPencilFill,
  BsCurrencyExchange,
  BsBarChartSteps,
  BsFillFileEarmarkPersonFill,
  BsMicrosoftTeams,
  BsListNested,
  BsList,
  BsFillBookmarkCheckFill,
  BsGear,
  BsBookmark,
  BsFillBookmarkDashFill,
  BsFillFileEarmarkPptFill,
  BsDiscord,
  BsTelegram,
} from 'react-icons/bs';
import { icons } from 'react-icons';
import { IoMdAdd } from 'react-icons/io';

const ROUTES = [
  {
    title: 'PRE-SALE',
    path_prefix: 'pre-sale',
    icons: MdAttachMoney,
    items: [
      {
        title: 'Pre-Sale List',
        path: `${APP_BASE_URL}/pre-sale/list`,
        icons: MdAttachMoney,
      },
      {
        title: 'Pre-Sale Bots Buy Config',
        path: `${APP_BASE_URL}/pre-sale/bots-buy-config`,
        icons: FaRobot,
      },
    ],
  },
  {
    title: 'KYC MANAGE',
    path_prefix: 'kyc',
    icons: BsFilePersonFill,
    items: [
      {
        title: 'KYC List',
        path: `${APP_BASE_URL}/kyc/list`,
        icons: BsFilePersonFill,
      },
      {
        title: 'KYC Black List',
        path: `${APP_BASE_URL}/kyc/black-list`,
        icons: MdOutlinePersonOff,
      },
    ],
  },
  {
    title: 'ANNOUNCEMENT MANAGE',
    path_prefix: 'announcement',
    icons: GrAnnounce,
    items: [
      {
        title: 'Create Article',
        path: `${APP_BASE_URL}/announcement/article/create`,
        icons: BsFillPencilFill,
      },
      {
        title: 'Article List',
        path: `${APP_BASE_URL}/announcement/article/list`,
        icons: GrArticle,
      },
      {
        title: 'Banner List',
        path: `${APP_BASE_URL}/announcement/banner/list`,
        icons: GiTatteredBanner,
      },
      {
        title: 'Article Tag',
        path: `${APP_BASE_URL}/announcement/article/Tag`,
        icons: BiTag,
      },
      {
        title: 'Social post',
        path: `${APP_BASE_URL}/announcement/postNews`,
        icons: BsFillPencilFill,
      }
    ],
  },
  {
    title: 'WALLET CONFIG',
    path_prefix: 'wallet',
    icons: BiWallet,
    items: [
      {
        title: 'Child Currencies',
        path: `${APP_BASE_URL}/wallet/child-currencies`,
        icons: BsCurrencyExchange,
      },
      {
        title: 'lending desposit',
        path: `${APP_BASE_URL}/wallet/lending-desposit`,
        icons: BsCurrencyExchange,
      },
      // {
      //   title: 'Deposit Tracking',
      //   path: `${APP_BASE_URL}/wallet/deposit`,
      //   icons: RiLuggageDepositLine,
      // },
      // {
      //   title: 'Transfer Tracking',
      //   path: `${APP_BASE_URL}/wallet/transfer`,
      //   icons: BiTransferAlt,
      // },
    ],
  },
  // {
  //   title: 'STAKE MANAGE',
  //   path_prefix: 'stake',
  //   icons: BiWallet,
  //   items: [
  //     {
  //       title: 'Stake List',
  //       path: `${APP_BASE_URL}/stake/listing`,
  //       icons: BsCurrencyExchange,
  //     },
  //     {
  //       title: 'User List',
  //       path: `${APP_BASE_URL}/stake/user/listing`,
  //       icons: BsCurrencyExchange,
  //     },
  //     {
  //       title: 'Unstake List',
  //       path: `${APP_BASE_URL}/stake/unstake/listing`,
  //       icons: BsCurrencyExchange,
  //     },
  //     {
  //       title: 'Create Stake',
  //       path: `${APP_BASE_URL}/stake/create`,
  //       icons: BsCurrencyExchange,
  //     },

  //     // {
  //     //   title: 'Deposit Tracking',
  //     //   path: `${APP_BASE_URL}/wallet/deposit`,
  //     //   icons: RiLuggageDepositLine,
  //     // },
  //     // {
  //     //   title: 'Transfer Tracking',
  //     //   path: `${APP_BASE_URL}/wallet/transfer`,
  //     //   icons: BiTransferAlt,
  //     // },
  //   ],
  // },
  // {
  //   title: 'PAYPAL CONFIG',
  //   path_prefix: 'paypal',
  //   icons: BiWallet,
  //   items: [
  //     {
  //       title: 'Deposit',
  //       path: `${APP_BASE_URL}/paypal/deposit`,
  //       icons: BsCurrencyExchange,
  //     },
  //     {
  //       title: 'Withdraw',
  //       path: `${APP_BASE_URL}/paypal/withdraw`,
  //       icons: BsCurrencyExchange,
  //     },
  //   ],
  // },
  // {
  //   title: 'LISTING MANAGE',
  //   path_prefix: 'listing',
  //   icons: BiWallet,
  //   items: [
  //     {
  //       title: 'Pending Request',
  //       path: `${APP_BASE_URL}/listing/pending`,
  //       icons: BsBookmark,
  //     },
  //     {
  //       title: 'Approve List',
  //       path: `${APP_BASE_URL}/listing/approved`,
  //       icons: BsCheck2Circle,
  //     },
  //   ],
  // },
  {
    title: 'PROFIT MANAGE',
    path_prefix: 'profit',
    icons: BiWallet,
    items: [
      {
        title: 'Dashboard',
        path: `${APP_BASE_URL}/profit/charts`,
        icons: BsBarChartSteps,
      },
      {
        title: 'Deposit Wallet',
        path: `${APP_BASE_URL}/profit/deposit/wallet`,
        icons: BsCurrencyExchange,
      },
      {
        title: 'Trade Wallet',
        path: `${APP_BASE_URL}/profit/trade/wallet`,
        icons: BsCurrencyExchange,
      },
      {
        title: 'History',
        path: `${APP_BASE_URL}/profit/history`,
        icons: BsBookmark,
      },
    ],
  },
  {
    title: 'BOTS ACCOUNT MANAGE',
    path_prefix: 'profit',
    icons: BiWallet,
    items: [
      {
        title: 'Bots List',
        path: `${APP_BASE_URL}/bots/listInfo`,
        icons: BsBarChartSteps,
      },
      {
        title: 'Host',
        path: `${APP_BASE_URL}/bots/host`,
        icons: BsBarChartSteps,
      },
      {
        title: 'Balance',
        path: `${APP_BASE_URL}/bots/balance`,
        icons: BsBarChartSteps,
      },
      // {
      //   title: 'Bots Wallets',
      //   path: `${APP_BASE_URL}/bots/wallets`,
      //   icons: BsWalletFill,
      // },
    ],
  },
  // {
  //   title: 'TEAM MANAGE',
  //   path_prefix: 'team',
  //   icons: BiWallet,
  //   items: [
  //     {
  //       title: 'Add Member',
  //       path: `${APP_BASE_URL}/team/create`,
  //       icons: BsFillFileEarmarkPersonFill,
  //     },

  //     {
  //       title: 'Member List',
  //       path: `${APP_BASE_URL}/team/list`,
  //       icons:BsMicrosoftTeams,
  //     },
  //   ],
  // },
  // {
  //   title: 'AIRDROP MANAGE',
  //   path_prefix: 'airdrop',
  //   icons: BiWallet,
  //   items: [
  //     {
  //       title: 'List Airdrop',
  //       path: `${APP_BASE_URL}/airdrop`,
  //       icons: CiBoxList,
  //     },
  //     {
  //       title: 'Task',
  //       path: `${APP_BASE_URL}/airdrop/task`,
  //       icons: CiBoxList,
  //     },
  //   ],
  // },
  /*{
    title: 'LENDING MANAGE',
    path_prefix: 'lending',
    icons: BiWallet,
    items: [
      {
        title: 'Lending List',
        path: `${APP_BASE_URL}/lending/list`,
        icons: BsListNested,
      },
      {
        title: 'Member Lending',
        path: `${APP_BASE_URL}/lending/members`,
        icons: BsMicrosoftTeams,
      },

      {
        title: 'Withdraw Histories',
        path: `${APP_BASE_URL}/lending/withdraws`,
        icons: BsList,
      },
      {
        title: 'Pay Histories',
        path: `${APP_BASE_URL}/lending/pay-histories`,
        icons: BsList,
      },
      {
        title: 'Create Lending',
        path: `${APP_BASE_URL}/lending/create`,
        icons: BsCurrencyExchange,
      },
    ],
  },*/
  {
    title: 'MARKET TIME',
    path_prefix: 'market-time',
    icons: BiSolidTimer,
    items: [
      {
        title: 'Hidden market',
        path: `${APP_BASE_URL}/market-time/all`,
        icons: BsFillBookmarkCheckFill,
      },
      {
        title: 'Meme market',
        path: `${APP_BASE_URL}/market-time/meme`,
        icons: BsFillBookmarkDashFill,
      },
    ],
  },
  {
    title: 'COIN LIST',
    path_prefix: 'coin-list',
    icons: FaWpforms,
    items: [
      {
        title: 'Coin List',
        path: `${APP_BASE_URL}/coin-list`,
        icons: CiViewList,
      },
      {
        title: 'Create Coin',
        path: `${APP_BASE_URL}/coin-list/create`,
        icons: LuNetwork,
      },
    ],
  },
  {
    title: 'REFERRAL',
    path_prefix: 'referral',
    icons: FaWpforms,
    items: [
      {
        title: 'Dashboard',
        path: `${APP_BASE_URL}/referral/dashboard`,
        icons: CiViewList,
      },
      {
        title: 'Commission Rate',
        path: `${APP_BASE_URL}/referral/config`,
        icons: BsGear,
      },
      {
        title: 'Reward Config',
        path: `${APP_BASE_URL}/referral/reward/config`,
        icons: CiViewList,
      },
      {
        title: 'Distribution Stats',
        path: `${APP_BASE_URL}/referral/distribution-stats`,
        icons: CiViewList,
      },
    ],
  },
  {
    title: 'TELEGRAM EVENT',
    path_prefix: 'telegram-event',
    icons: FaTasks,
    items: [
      {
        title: 'Winners',
        path: `${APP_BASE_URL}/telegram-event/winners`,
        icons: MdPeopleOutline,
      },
    ],
  },
  {
    title: 'COMPETITION',
    path_prefix: 'competition',
    icons: GiChampions,
    items: [
      {
        title: 'Competition List',
        path: `${APP_BASE_URL}/competitions/list`,
        icons: CiViewList,
      },
      {
        title: 'Create competition',
        path: `${APP_BASE_URL}/competitions/create`,
        icons: IoMdAdd,
      },
    ],
  },
];

export default ROUTES;
