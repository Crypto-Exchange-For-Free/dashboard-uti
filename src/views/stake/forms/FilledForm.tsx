import moment from 'moment';
import { FormStakeField } from './type';
import { Form, Spin } from 'antd';
import { useForm } from 'antd/lib/form/Form';
import { useGetStakeById } from '@/hooks/stake/handleStake/useGetStakeById';
import { ENDED, RUNNING, UPCOMING } from '../constants';
import FormItems from './components/FormItem';
import { useEffect } from 'react';

type Props = {
  handleFinish?: (value: FormStakeField) => void;
  buttonTitle: string;
  isLoading?: boolean;
  disabled: boolean;
  stake_id: string;
};
const StakeForm = ({
  handleFinish,
  buttonTitle,
  disabled,
  stake_id,
  isLoading,
}: Props) => {
  const [form] = useForm();
  const { data: response, isLoading: getStakeLoading } = useGetStakeById(
    stake_id as string
  );
  const stake = response?.data;
  useEffect(() => {
    let initialValues = {
      staking_name: stake?.staking_name,
      description: stake?.description,
      currency_id: stake?.currency_id,
      time: [moment(stake?.start_time), moment(stake?.end_time)],
      active: stake?.active,
      ref_link: stake?.ref_link,
      total_amount: Number(stake?.total_amount),
      cap_amount: Number(stake?.cap_amount),
      min_amount: Number(stake?.min_amount),
      cap_amount_per_user: Number(stake?.cap_amount_per_user),
      rewards: stake?.rewards,
    };
    form.setFieldsValue(initialValues);
    return () => {
      form.resetFields();
    };
  }, [form, stake]);
  let status = '';
  if (moment(stake?.end_time).toDate() < new Date()) status = ENDED;
  else if (moment(stake?.start_time).toDate() > new Date()) status = UPCOMING;
  else if (moment(stake?.end_time).toDate() >= new Date()) status = RUNNING;
  if (getStakeLoading) return <Spin style={{ margin: 'auto' }} size='large' />;
  return (
    <>
        <Form
          layout='vertical'
          form={form}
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
            isRequired={false}
            isDisabled={disabled}
            buttonTitle={buttonTitle}
            loading={isLoading}
            status={status}
          />
        </Form>
    </>
  );
};
export default StakeForm;
