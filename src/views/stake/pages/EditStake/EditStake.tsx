import { useParams } from 'react-router-dom';
import { useUpdateStake } from '@/hooks/stake/handleStake/useUpdateStake';
import { FormStakeField } from '../../forms/type';
import StakeForm from '../../forms/FilledForm';
import { StakeBody } from '@/hooks/stake/types/stakeDto';
import BackToList from '../../components/BacktoList';
import { notification } from 'antd';
const EditStake = () => {
  const [api, contextHolder] = notification.useNotification();
  const { stake_id } = useParams();
  const { mutate, isLoading } = useUpdateStake();
  const handleFinish = (value: FormStakeField) => {
    const body: StakeBody = {
      info: {
        staking_name: value.staking_name,
        description: value.description,
        currency_id: value.currency_id,
        start_time: value.time?.[0].toDate(),
        end_time: value.time?.[1].toDate(),
        active: Boolean(value.active),
        ref_link: value.ref_link,
        total_amount: value.total_amount,
        cap_amount: value.cap_amount,
        min_amount: value.min_amount,
        cap_amount_per_user: value.cap_amount_per_user,
      },
      rewards: value.rewards,
    };
    mutate(
      { stake_id: stake_id as string, body },
      {
        onSuccess() {
          notification.success({
            message: 'Updated successfully',
          });
        },
        onError() {
          notification.error({
            message: 'Update failed',
          });
        },
      }
    );
  };

  return (
    <>
      {contextHolder}
      <BackToList />
      <div className='flex items-center justify-center  '>
        <StakeForm
          handleFinish={handleFinish}
          buttonTitle='Update +'
          stake_id={stake_id as string}
          disabled={false}
          isLoading={isLoading}
        />
      </div>
    </>
  );
};

export default EditStake;
