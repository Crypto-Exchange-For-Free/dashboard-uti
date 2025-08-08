import Back from '@/views/stake/components/Back';
import { Input, Radio } from 'antd';
import React from 'react';

type Props = {
  placeholder: string;
  status: string;
  search: string;
  useBack?: boolean;
  setStatus: (value: string) => void;
  setSearch: (value: string) => void;
  setPage: (value: number) => void;
};

const HistoryTopbar = ({
  placeholder,
  status,
  setStatus,
  search,
  setSearch,
  setPage,
  useBack=true,
}: Props) => {
  return (
    <>
      {useBack &&<Back /> }
      <div className='flex justify-between items-center gap-2 mt-2'>
        <Input.Search
          style={{ width: 300, marginBottom: 10 }}
          placeholder={placeholder}
          enterButton
          allowClear
          value={search}
          onChange={(e) => {
            setSearch(e.target.value)
            setPage(1);
          }
          }
        />
        <div className='mb-3'>
          <Radio.Group
            value={status}
            onChange={(e) => {
              setStatus(e.target.value)
              setPage(1)
            }
              
            }
          >
            <Radio.Button value=''>List Of History</Radio.Button>

            <Radio.Button style={{ color: '#32CD32' }} value='finished'>
              Finished
            </Radio.Button>
            <Radio.Button style={{ color: '#cb7f14' }} value='pending'>
              Pending
            </Radio.Button>
          </Radio.Group>
        </div>
      </div>
    </>
  );
};
export default HistoryTopbar;
