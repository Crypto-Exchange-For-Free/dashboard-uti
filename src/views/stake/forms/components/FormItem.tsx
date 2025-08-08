import { CurrencyIcon } from '@/components';
import { Button, Col, DatePicker, Form, Input, Row, Select } from 'antd';
import { MinusCircleOutlined, PlusOutlined } from '@ant-design/icons';
import { currenciesState } from '@/recoils';
import { useRecoilValue } from 'recoil';
import TextArea from 'antd/lib/input/TextArea';
import { ENDED, RUNNING, UPCOMING } from '../../constants';
import FormStyle from '../Form.Style';

const { RangePicker } = DatePicker;
type Props = {
  isRequired: boolean;
  isDisabled: boolean;
  buttonTitle: string;
  status?: string;
  isCreate?: boolean;
  loading?: boolean;
};

const optionsActive = [
  { value: true, label: 'Active' },
  { value: false, label: 'UnActive' },
];
const FormItems = ({
  buttonTitle,
  isRequired,
  isDisabled,
  isCreate,
  status,
  loading,
}: Props) => {
  const currencies = useRecoilValue(currenciesState);
  if (status === ENDED) isDisabled = true;
  const buttonWrapCol = {
    xs: { span: 24, offset: 19 },
    sm: { span: 24, offset: 21 },
    md: { span: 24, offset: 22 },
  };
  return (
    <FormStyle>
      <Form.Item wrapperCol={buttonWrapCol}>
        {buttonTitle && (
          <Button
            type='primary'
            disabled={status === ENDED ? true : false}
            htmlType='submit'
            loading={loading}
          >
            {buttonTitle}
          </Button>
        )}
      </Form.Item>
      <Row gutter={10}>
        <Col span={8}>
          <Form.Item
            label='Name'
            name='staking_name'
            rules={[
              {
                required: isRequired,
                message: 'Please fill out this field!',
              },
            ]}
          >
            <Input placeholder='Enter name' disabled={isDisabled} />
          </Form.Item>
          <Form.Item
            label='Currency'
            name='currency_id'
            rules={[
              {
                required: isRequired,
                message: 'Please fill out this field!',
              },
            ]}
          >
            <Select
              disabled={status === RUNNING ? true : isDisabled}
              placeholder='Select Currency'
              allowClear
              showSearch
              labelInValue={false}
            >
              {currencies?.map((curr) => (
                <Select.Option key={curr.id} value={curr.id}>
                  <div className='flex items-center'>
                    <CurrencyIcon
                      currency_id={curr.id}
                      isCircle
                      style={{
                        marginRight: '0.5rem',
                      }}
                    />
                    <span> {curr.id.toLocaleUpperCase()}</span>
                  </div>
                </Select.Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item label='Ref link' name='ref_link'>
            <Input disabled={isDisabled} placeholder='Enter ref link' />
          </Form.Item>
        </Col>
        <Col span={8}>
          <Form.Item
            label='Total amount'
            name='total_amount'
            rules={[
              {
                required: isRequired,
                message: 'Please fill out this field !',
              },
            ]}
          >
            <Input
              disabled={isDisabled}
              type='number'
              placeholder='Enter total amount'
            />
          </Form.Item>

          <Form.Item
            label='Min amount'
            name='min_amount'
            rules={[
              {
                required: isRequired,
                message: 'Please fill out this field !',
              },
            ]}
          >
            <Input
              disabled={isDisabled}
              type='number'
              placeholder='Enter min amount'
            />
          </Form.Item>
          <Form.Item
            label='Cap amount'
            name='cap_amount'
            rules={[
              {
                required: isRequired,
                message: 'Please fill out this field !',
              },
            ]}
          >
            <Input
              disabled={isDisabled}
              type='number'
              placeholder='Enter cap amount'
            />
          </Form.Item>
        </Col>
        <Col span={8}>
          <Form.Item
            label='Cap amount/User'
            name='cap_amount_per_user'
            rules={[
              {
                required: isRequired,
                message: 'Please fill out this field !',
              },
            ]}
          >
            <Input
              disabled={isDisabled}
              type='number'
              placeholder='Enter Cap amount per user'
            />
          </Form.Item>
          <Form.Item
            label='Active'
            name='active'
            rules={[
              {
                required: isRequired,
                message: 'Please fill out this field !',
              },
            ]}
          >
            <Select
              disabled={isDisabled}
              placeholder='Choose currency'
              options={optionsActive}
            />
          </Form.Item>
          <Form.Item
            label='Time'
            name='time'
            rules={[
              {
                required: isRequired,
                message: 'Please fill out this field!',
              },
            ]}
          >
            <RangePicker
              disabled={isDisabled}
              showTime
              className='w-full range-picker'
            />
          </Form.Item>
        </Col>
      </Row>

      <Form.Item label='Description' name='description'>
        <TextArea disabled={isDisabled} rows={4} placeholder='Description' />
      </Form.Item>

      <Form.Item label='Rewards'>
        <Form.List initialValue={[{}]} name='rewards'>
          {(fields, { add, remove }) => (
            <>
              {fields.map(({ key, name, ...restField }, index) => (
                <div className='reward_space' key={key}>
                  <Form.Item
                    {...restField}
                    name={[name, 'period']}
                    rules={[
                      {
                        required: true,
                        message: 'Please fill out this field',
                      },
                    ]}
                  >
                    <Input
                      type='number'
                      disabled={status === RUNNING ? true : isDisabled}
                      placeholder='Period'
                    />
                  </Form.Item>
                  <Form.Item
                    {...restField}
                    name={[name, 'annual_rate']}
                    rules={[
                      {
                        required: true,
                        message: 'Please fill out this field',
                      },
                    ]}
                  >
                    <Input
                      type='number'
                      disabled={status === RUNNING ? true : isDisabled}
                      placeholder='Annual rate'
                    />
                  </Form.Item>

                  {isCreate
                    ? index > 0 &&
                      !isDisabled && (
                        <MinusCircleOutlined onClick={() => remove(name)} />
                      )
                    : index > 0 &&
                      !isDisabled &&
                      status === UPCOMING && (
                        <MinusCircleOutlined onClick={() => remove(name)} />
                      )}
                </div>
              ))}
              <Form.Item>
                {isCreate
                  ? !isDisabled && (
                      <Button
                        type='dashed'
                        onClick={() => add()}
                        block
                        icon={<PlusOutlined />}
                      >
                        Add field
                      </Button>
                    )
                  : !isDisabled &&
                    status === UPCOMING && (
                      <Button
                        type='dashed'
                        onClick={() => add()}
                        block
                        icon={<PlusOutlined />}
                      >
                        Add field
                      </Button>
                    )}
              </Form.Item>
            </>
          )}
        </Form.List>
      </Form.Item>
    </FormStyle>
  );
};
export default FormItems;
