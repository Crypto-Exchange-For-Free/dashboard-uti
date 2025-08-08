import React from 'react';
import styled from 'styled-components';
import { Table } from 'antd';
import { formatDistance } from 'date-fns';
import { Link } from 'react-router-dom';
import { useFetchApprovedListing } from '@/hooks/listing/approve/useFetchApprovedListing';

const ListingPendingList = () => {
  const loading = false;
  const [page, setpage] = React.useState(1);
  const { data } = useFetchApprovedListing();

  const list = (data || [])?.map((item) => {
    return {
      memberId: item?.memberId,
      packId: item?.packId,
      name: item?.name,
      email: item?.email,
      time: item?.createdAt,
      coins: item?.tokenType,
      action: (
        <div key={item?.id} className='d-flex gap-2'>
          <Link to={`/dashboard/listing/approved/detail/${item?.id}`}>
            View Detail
          </Link>
        </div>
      ),
    };
  });

  const columns = [
    {
      title: 'Member Id',
      dataIndex: 'memberId',
      key: 'memberId',
    },
    {
      title: 'Pack ID',
      dataIndex: 'packId',
      key: 'packId',
      render: (packId: string) => {
        return (
          <a
            target={'_blank'}
            href={`https://docs.google.com/spreadsheets/d/1sOHrGsgWu69VSGq_csvpfoC_coKVlsKeldkCZONlpR0/edit#gid=0&range=${
              Number(packId) + 1
            }:${Number(packId) + 1}`} rel="noreferrer"
          >
            {`Package ${packId}`}
          </a>
        );
      },
    },
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email',
    },
    {
      title: 'Coin Types',
      dataIndex: 'coins',
      key: 'coins',
    },
    {
      title: 'Time',
      dataIndex: 'time',
      key: 'time',
      render: (date: string) => {
        const dayWithSuffix = formatDistance(new Date(date), new Date(), {
          addSuffix: true,
        });
        return dayWithSuffix;
      },
    },
    {
      title: 'Action',
      dataIndex: 'action',
      key: 'action',
    },
  ];

  return (
    <div>
      <div className='mt-3'>
        <PaypalDepositListStyles>
          <Table
            columns={columns}
            dataSource={list}
            loading={loading}
            pagination={{
              current: page,
              pageSize: 15,
              total: list.length,
              onChange: (page) => {
                setpage(page);
              },
            }}
          />
        </PaypalDepositListStyles>
      </div>
    </div>
  );
};

export default ListingPendingList;

const PaypalDepositListStyles = styled.div`
  .redirect__to__create {
    margin-bottom: 40px;
    .create {
      text-decoration: none;
    }
  }

  .ant-table-cell {
    .btn__update {
      a {
        text-decoration: none;
      }
    }
  }
`;
