import { formatDate } from '@/helpers/formatDate';
import { Table } from 'antd';
import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { PAGESIZE } from '../../constants';
import TopCardStatistic from '../../components/TopCardStatistic';
import { useFetchRewardStatistic } from '@/hooks/stake/rewards/useRewardStatistic';
import HistoryTopbar from './components/HistoryTopbar';
import { useFetchRewardHistory } from '@/hooks/stake/history/useFetchRewardHistory';
import { formatNumber } from '@/helpers/formatNumber';

const StakeHistory = () => {
  const { reward_id } = useParams();
  const { data: statisticData, isLoading: statisticLoading } =
    useFetchRewardStatistic(Number(reward_id));
  const [search, setSearch] = useState<string>('');
  const [statusHistory, setStatusHistory] = useState<string>('');
  const [page, setPage] = useState<number>(1);
  const { data, isLoading } = useFetchRewardHistory(
    Number(reward_id),
    search,
    statusHistory,
    page
  );
  const columns = [
    {
      title: 'Serial',
      dataIndex: 'serial',
      rowScope: 'row',
    },
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email',
    },
    {
      title: 'UID',
      dataIndex: 'uid',
      key: 'uid',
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
      title: 'Release Date',
      dataIndex: 'release_date',
      key: 'release_date',
    },

    {
      title: 'Lockup Date',
      dataIndex: 'lockup_date',
      key: 'lockup_date',
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
    },
  ];
  const list = data?.data.map((item, index) => {
    return {
      key: index,
      serial: (page-1) * PAGESIZE  + index + 1,
      email: item.email,
      uid: (
        <a href={`/tower/users/user-directory/${item.uid}/balances`}>
          {item.uid}
        </a>
      ),

      stake_id: item.stake_id,
      reward_id: item.reward_id,
      period: item.reward.period,
      annual_rate: item.reward.annual_rate,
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
  const paginationConfig = {
    current:  page,
    pageSize: PAGESIZE,
    total: data?.total,
    onChange: (page:number) => {
      setPage(page);
    },
  };
  return (
    <div>
      <HistoryTopbar
        placeholder='enter uid to search'
        search={search}
        setSearch={setSearch}
        status={statusHistory}
        setStatus={setStatusHistory}
        setPage={setPage}
      />

      <TopCardStatistic
        statistic_1={{
          title: 'Need to pay',
          value: formatNumber(statisticData?.data.needToPay),
          color: '#cb7f14',
        }}
        statistic_2={{
          title: 'Paid',
          value: formatNumber(statisticData?.data.paid),
          color: '#32CD32',
        }}
        suffix={statisticData?.data.currency_id.toLocaleUpperCase()}
        isLoading={statisticLoading}
      />

      <Table
        pagination={paginationConfig}
        loading={isLoading}
        dataSource={list}
        columns={columns}
      ></Table>
    </div>
  );
};
export default StakeHistory;
