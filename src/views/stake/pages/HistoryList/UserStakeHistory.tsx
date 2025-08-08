import { formatDate } from '@/helpers/formatDate';
import { Input, Table } from 'antd';
import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { PAGESIZE } from '../../constants';
import { useUserHistory } from '@/hooks/stake/history/useUserHistory';
import HistoryTopbar from './components/HistoryTopbar';
import { useFetchUserStatistic } from '@/hooks/stake/user/useFetchUserStatistc';
import CardStatisticStyle from './UserHistory.Style';
import { formatNumber } from '@/helpers/formatNumber';
import Back from '@/views/stake/components/Back';

const UserHistory = () => {
  const { member_id } = useParams();
  const [search, setSearch] = useState<string>('');
  const [statisticSearch, setStatisticSearch] = useState<string>('');
  const [statusHistory, setStatusHistory] = useState<string>('');
  const [page, setPage] = useState<number>(1);
  const { data: statisticData, isLoading: statisticLoading } =
    useFetchUserStatistic(member_id as string, statisticSearch);
  const { data, isLoading } = useUserHistory(
    Number(member_id),
    statusHistory,
    search,
    page
  );
  const statistics = statisticData?.data;
  const currency_ids = [];
  for (const currency_id in statistics) {
    currency_ids.push(currency_id);
  }

  const historyColumns = [
    {
      title: 'Serial',
      dataIndex: 'serial',
      rowScope: 'row',
    },

    {
      title: 'Stake ID',
      dataIndex: 'stake_id',
      key: 'stake_id',
    },
    {
      title: 'Reward ID',
      dataIndex: 'reward_id',
      key: 'reward_id',
    },
    {
      title: 'Currency',
      dataIndex: 'currency_id',
      key: 'currency_id',
    },
    {
      title: 'Period',
      dataIndex: 'period',
      key: 'period',
    },
    {
      title: 'Annual rate',
      dataIndex: 'annual_rate',
      key: 'annual_rate',
    },
    {
      title: 'Amount',
      dataIndex: 'amount',
      key: 'amount',
    },
    {
      title: 'Finish Amount',
      dataIndex: 'finish_amount',
      key: 'finish_amount',
    },

    {
      title: 'Release date',
      dataIndex: 'release_date',
      key: 'release_date',
    },

    {
      title: 'Lockup date',
      dataIndex: 'lockup_date',
      key: 'lockup_date',
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
    },
  ];
  const historyDataSource = data?.data.map((item, index) => {
    return {
      key: index,
      serial: (page-1) * PAGESIZE  + index + 1,
      stake_id: item.stake_id,
      reward_id: item.reward_id,
      currency_id: item.currency_id,
      period: formatNumber(item.reward.period),
      annual_rate: formatNumber(item.reward.annual_rate),
      amount: formatNumber(Number(item.amount)),
      finish_amount: formatNumber(item.finish_amount),
      release_date: formatDate(item.release_date),
      lockup_date: formatDate(item.lockup_date),
      status: item.status ? (
        <span style={{ color: '#32CD32' }}>Finished</span>
      ) : (
        <span style={{ color: '#cb7f14' }}>Pending</span>
      ),
    };
  });

  const statisticColumns = [
    {
      title: 'Serial',
      dataIndex: 'serial',
      rowScope: 'row',
    },

    {
      title: 'Currency',
      dataIndex: 'currency',
      key: 'currency',
    },
    {
      title: 'Need to pay',
      dataIndex: 'needToPay',
      key: 'needToPay',
    },
    {
      title: 'Paid',
      dataIndex: 'paid',
      key: 'paid',
    },
    {
      title: 'Total Amount',
      dataIndex: 'totalAmount',
      key: 'totalAmount',
    },
  ];
  const statisticDataSource = currency_ids.map((currency_id, index) => {
    const currencyPayInfo = statistics?.[currency_id];
    const needToPay = currencyPayInfo?.needToPay;
    const paid = currencyPayInfo?.paid;
    const totalAmount = currencyPayInfo?.totalAmount;
    return {
      key: index,
      serial: index + 1,
      currency: currency_id,
      needToPay: formatNumber(needToPay),
      paid: formatNumber(paid),
      totalAmount: formatNumber(totalAmount),
    };
  });
  const paginationConfig = {
    current: page,
    pageSize: PAGESIZE,
    total: data?.total,
    onChange: (page: number) => {
      setPage(page);
    },
  };
  return (
    <CardStatisticStyle>
    <Back />
      <div className='mt-1'>
        <Input.Search
          style={{ width: 300, marginBottom: 10 }}
          placeholder='enter currency id to search...'
          enterButton
          allowClear
          value={statisticSearch}
          onChange={(e) => {
            setStatisticSearch(e.target.value);
            setPage(1);
          }}
        />
        <Table
          loading={statisticLoading}
          dataSource={statisticDataSource}
          columns={statisticColumns}
        ></Table>
        <HistoryTopbar
          placeholder='enter stake id to search...'
          search={search}
          setSearch={setSearch}
          status={statusHistory}
          setStatus={setStatusHistory}
          setPage={setPage}
          useBack={false}
        />
        <Table
          pagination={paginationConfig}
          loading={isLoading}
          dataSource={historyDataSource}
          columns={historyColumns}
        ></Table>
      </div>
    </CardStatisticStyle>
  );
};
export default UserHistory;
