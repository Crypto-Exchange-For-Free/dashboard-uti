
import { ArrowLeftOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
const Back = () => {
  const navigate = useNavigate();
  return (
    <span
      className='cursor-pointer text-gray-600 font-bold '
      onClick={() => navigate(-1)}
    >
      <ArrowLeftOutlined style={{ fontSize: 20, paddingRight: 15 }} />
      Back
    </span>
  );
};
export default Back;
