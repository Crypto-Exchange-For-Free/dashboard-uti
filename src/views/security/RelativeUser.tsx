import { useFetchRelativeUser } from '@/hooks/security/useGetRelativeUser';
import { Table } from 'antd';
import { Link, useParams } from 'react-router-dom';

const RelativeUser = () => {
  const { userIp } = useParams<{ userIp: string }>();
  const { data, isLoading } = useFetchRelativeUser(userIp as string);
  const relativeUsers = data?.data.users;
  const columns = [
    {
      title: 'Serial',
      dataIndex: 'serial',
      key: 'serial',
    },
    {
      title: 'User ID',
      dataIndex: 'userId',
      key: 'userId',
    },
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email',
    },
    {
      title: 'Role',
      dataIndex: 'role',
      key: 'role',
    },
    {
      title: 'State',
      dataIndex: 'state',
      key: 'state',
    },
  ];
  const dataSource = relativeUsers?.map((user, index) => {
    const { id, email, role, state } = user;
    return {
      key: index,
      serial: index + 1,
      userId: id,
      email,
      role,
      state,
    };
  });
  return (
    <div>
        <Link  className='mb-2 text-base' to={'/dashboard/check-user/all'} >&larr; Back </Link>
      <Table columns={columns} dataSource={dataSource} loading={isLoading} />
    </div>
  );
};
export default RelativeUser;
