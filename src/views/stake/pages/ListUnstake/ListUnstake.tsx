import { formatDate } from '@/helpers/formatDate';
import { Input, Table } from 'antd';
import { useState } from 'react';
import { PAGESIZE } from '../../constants';
import { useFetchUnStake } from '@/hooks/stake/unstake/useFetchUnstake';

const UnstakeList = () => {
  const [page, setPage] = useState<number>(1);
  const [search, setSearch] = useState<string>('');
  const { data, isLoading } = useFetchUnStake(page, search);
  const unstakes = data?.data;

  const columns = [
    {
      title: 'Serial',
      dataIndex: 'serial',
      rowScope: 'row',
    },
    {
      title: 'Unstake ID',
      dataIndex: 'id',
      key: 'id',
    },

    {
      title: 'UID',
      dataIndex: 'uid',
      key: 'uid',
    },
    
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email',
    },
    {
      title: 'Completed at',
      dataIndex: 'completed_at',
      key: 'completed_at',
    },
    {
      title: 'Currency',
      dataIndex: 'currency_id',
      key: 'currency',
    },

    {
      title: 'Amount',
      dataIndex: 'amount',
      key: 'amount',
    },
  ];
  const dataSource = unstakes?.map((unstake, index) => {
    return {
      key: index,
      serial: (page-1) * PAGESIZE  + index + 1,
      id: unstake.id,
      uid: (
        <a href={`/tower/users/user-directory/${unstake.uid}/balances`}>
          {unstake.uid}
        </a>
      ),
      email: unstake.email,
      completed_at: formatDate(unstake.completed_at),
      currency_id: unstake.currency_id.toLocaleUpperCase(),
      amount: Number(unstake.amount),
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
      <Input.Search
        style={{ width: 300 }}
        placeholder='Enter uid to search'
        enterButton
        allowClear
        value={search}
        onChange={(e) => {
          setSearch(e.target.value)
          setPage(1);}  
        }
      />
      <div className='mt-3'>
        <Table
          pagination={paginationConfig}
          loading={isLoading}
          columns={columns}
          dataSource={dataSource}
        />
      </div>
    </div>
  );
};
export default UnstakeList;
