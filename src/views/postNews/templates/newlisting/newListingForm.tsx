import { Space, Input, Form, DatePicker } from 'antd';
export interface NewListingBody {
  tokenId?: string;
  tokenName?: string;
  pairs?: string;
  tags?: string;
  imageUrl?: string;
  detailUrl?: string;
  xUsername?: string;
}
interface NewListingFormItemProps{
  onPickDate: (_: any, dateString: string) => void;
}
export const NewListingFormItem = ({onPickDate}: NewListingFormItemProps) => {
  return (
    <>
      <Space.Compact>
        <Form.Item label='Token ID' name='tokenId'>
          <Input type='text' placeholder='example: USDT, BTC,..' />
        </Form.Item>
        <Form.Item label='Token Name' name='tokenName'>
          <Input type='text' placeholder='example: Tether, Bitcoin,..' />
        </Form.Item>
      </Space.Compact>
      <Space.Compact>
        <Form.Item
          rules={[
            {
              pattern:
                /^([A-Za-z0-9]+\/[A-Za-z0-9]+)(,[A-Za-z0-9]+\/[A-Za-z0-9]+)*$/,
              message:
                'Please input follow format (ex: PENGU/USDT,PENGU/USDC,PENGU/SOL)',
            },
          ]}
          label='Trading pairs'
          name='pairs'
        >
          <Input
            type='text'
            placeholder='example: PENGU/USDT,PENGU/USDC,PENGU/SOL'
          />
        </Form.Item>
        <Form.Item
          rules={[
            {
              pattern: /^#[A-Za-z0-9_]+(,#[A-Za-z0-9_]+)*$/,
              message:
                'Please input follow formatt (ex: #new_listing,#pengu,#Pengu)',
            },
          ]}
          label='Hashtags'
          name='tags'
        >
          <Input
            type='text'
            placeholder='example: #new_listing,#pengu,#Pengu'
          />
        </Form.Item>
      </Space.Compact>
      <Form.Item label='Image URL' name='imageUrl'>
        <Input
          type='text'
          placeholder='example: https://pbs.twimg.com/media/GfNs0J0asAA-jCq?format=jpg&name=medium'
        />
      </Form.Item>
      <Form.Item label='Detail URL' name='detailUrl'>
        <Input
          type='text'
          placeholder='example: https://mecacex.com/news/detail/41'
        />
      </Form.Item>
      <Form.Item label='Lister X Username' name='xUsername'>
        <Input type='text' placeholder='example: @pudgypenguins' />
      </Form.Item>
      <Form.Item label='Listing data' name='data'>
        <DatePicker onChange={onPickDate} />
      </Form.Item>
    </>
  );
};
