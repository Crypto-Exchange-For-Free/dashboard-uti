import { StakeBody } from '@/hooks/stake/types/stakeDto';
import { useCreateStake } from '@/hooks/stake/handleStake/useCreateStake';
import { FormStakeField } from '../../forms/type';
import { useForm } from 'antd/lib/form/Form';
import { Form } from 'antd';
import BackToList from '../../components/BacktoList';
import { notification } from 'antd';
import FormItems from '../../forms/components/FormItem';
const CreateStakePage = () => {
  const { mutate, isLoading } = useCreateStake();
  const [form] = useForm();
  const [api, contextHolder] = notification.useNotification();

  const handleFinish = (value: FormStakeField) => {
    const body: StakeBody = {
      info: {
        staking_name: value.staking_name,
        description: value.description,
        currency_id: value.currency_id,
        start_time: value.time[0].toDate(),
        end_time: value.time[1].toDate(),
        active: value.active,
        ref_link: value.ref_link,
        total_amount: value.total_amount,
        cap_amount: value.cap_amount,
        min_amount: value.min_amount,
        cap_amount_per_user: value.cap_amount_per_user,
      },
      rewards: value.rewards,
    };
    mutate(body, {
      onSuccess() {
        notification.success({
          message: 'Created successfully',
        });
      },
      onError() {
        notification.error({
          message: 'Create failed',
        });
      },
    });
    form.resetFields();
  };

  return (
    <>
      {contextHolder}
      <BackToList />
      <Form
        form={form}
        layout='vertical'
        onFinish={handleFinish}
        name='basic'
        style={{
          maxWidth: 1000,
          textAlign: 'left',
          margin: 'auto',
        }}
        initialValues={{
          remember: true,
        }}
        autoComplete='off'
      >
        <FormItems
          isDisabled={false}
          isRequired={true}
          buttonTitle='Create +'
          isCreate={true}
          loading={isLoading}
        />
      </Form>
    </>
  );
};
export default CreateStakePage;
