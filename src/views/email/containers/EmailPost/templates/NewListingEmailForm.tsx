import React, { useEffect } from 'react';
import { Form, Input, DatePicker, Row, Col } from 'antd';
import moment from 'moment';
import { AnnouncementEmailNewListing } from '../../../constants';
import { AnnouncementSidebarKey } from '@/views/annoucement/pages/Article/constants';

// Fixed Props interface for better type safety
interface Props {
  contentState: AnnouncementEmailNewListing;
  setChangeKey: (key: keyof AnnouncementEmailNewListing, value: any) => void;
}

// Properly typed component
const NewListingEmailForm: React.FC<Props> = ({
  contentState,
  setChangeKey,
}) => {
  const [form] = Form.useForm();

  useEffect(() => {
    form.setFieldsValue({
      tokenNameSymbol: contentState.tokenNameSymbol,
      tradingPairsRaw: contentState.tradingPairsRaw,
      tradingStartDate: contentState.tradingStartDate ? moment(contentState.tradingStartDate) : null,
      depositsOpenDate: contentState.depositsOpenDate ? moment(contentState.depositsOpenDate) : null,
      withdrawalsOpenDate: contentState.withdrawalsOpenDate ? moment(contentState.withdrawalsOpenDate) : null,
      moreInfoUrl: contentState.moreInfoUrl,
      announcementDate: contentState.announcementDate ? moment(contentState.announcementDate) : null,
      bannerHeaderUrl: contentState.bannerHeaderUrl,
      bannerFooterUrl: contentState.bannerFooterUrl,
      bannerUrl: contentState.bannerUrl,
      projectWebsite: contentState.projectWebsite,
      telegramLink: contentState.telegramLink,
      discordLink: contentState.discordLink,  
    });
  }, [contentState, form]);

  const handleDateChange = (key: keyof AnnouncementEmailNewListing, date: moment.Moment | null) => {
    setChangeKey(key, date ? date.format('YYYY-MM-DD') : '');
  };

  const handleInputChange = (key: keyof AnnouncementEmailNewListing) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setChangeKey(key, e.target.value);
    
    // Validate after change
    form.validateFields([key])
      .catch(() => {
        // Silent catch for validation errors
      });
  };

  const isImageUrl = (url: string | undefined) => {
    return url && /\.(jpeg|jpg|gif|png|webp|svg)$/i.test(url);
  };

  const isValidUrl = (url: string) => {
    try {
      new URL(url);
      return true;
    } catch (e) {
      return false;
    }
  };

  return (
    <Form 
      layout="vertical" 
      form={form}
      requiredMark="optional"
    >
      <Form.Item 
        label="Token Name / Symbol" 
        name="tokenNameSymbol"
        rules={[{ required: true, message: 'Please enter token name/symbol' }]}
      >
        <Input 
          onChange={handleInputChange('tokenNameSymbol')} 
          placeholder='BTC'
        />
      </Form.Item>

      <Form.Item 
        label="Trading Pairs (comma separated)" 
        name="tradingPairsRaw"
        rules={[{ required: true, message: 'Please enter trading pairs' }]}
      >
        <Input 
          onChange={handleInputChange('tradingPairsRaw')} 
          placeholder='BTC/ETH,BTC/USDT'
        />
      </Form.Item>

      <Row gutter={16}>
        <Col span={8}>
          <Form.Item 
            label="Trading Start Date" 
            name="tradingStartDate"
            rules={[{ required: true, message: 'Please select trading start date' }]}
          >
            <DatePicker 
              onChange={(date) => handleDateChange('tradingStartDate', date)} 
            />
          </Form.Item>
        </Col>
        
        <Col span={8}>
          <Form.Item 
            label="Deposits Open Date" 
            name="depositsOpenDate"
            rules={[{ required: true, message: 'Please select deposits open date' }]}
          >
            <DatePicker 
              onChange={(date) => handleDateChange('depositsOpenDate', date)} 
            />
          </Form.Item>
        </Col>
        
        <Col span={8}>
          <Form.Item 
            label="Withdrawals Open Date" 
            name="withdrawalsOpenDate"
            rules={[{ required: true, message: 'Please select withdrawals open date' }]}
          >
            <DatePicker 
              onChange={(date) => handleDateChange('withdrawalsOpenDate', date)} 
            />
          </Form.Item>
        </Col>
      </Row>

      <Form.Item 
        label="More Info URL" 
        name="moreInfoUrl"
        rules={[
          { required: true, message: 'Please enter info URL' },
          { validator: (_, value) => {
              if (!value || isValidUrl(value)) {
                return Promise.resolve();
              }
              return Promise.reject(new Error('Please enter a valid URL'));
            }
          }
        ]}
      >
        <Input onChange={handleInputChange('moreInfoUrl')} />
      </Form.Item>

      <Form.Item 
        label="Announcement Date (for footer)" 
        name="announcementDate"
        rules={[{ required: true, message: 'Please select announcement date' }]}
      >
        <DatePicker onChange={(date) => handleDateChange('announcementDate', date)} />
      </Form.Item>

      <Form.Item 
        label="Main Banner URL (optional)" 
        name="bannerUrl"
        rules={[
          { required: false },
          { validator: (_, value) => {
              if (!value || isValidUrl(value)) {
                return Promise.resolve();
              }
              return Promise.reject(new Error('Please enter a valid URL'));
            }
          }
        ]}
      >
        <Input onChange={handleInputChange('bannerUrl')}  />
        {isImageUrl(contentState.bannerUrl) && (
          <div style={{ marginTop: 12 }}>
            <img
              src={contentState.bannerUrl}
              alt="Main Banner Preview"
              style={{ maxWidth: '100%', borderRadius: 8 }}
            />
          </div>
        )}
      </Form.Item>
      <Form.Item 
        label="Official Website (optional)" 
        name="projectWebsite"
        rules={[
          { required: false },
          { validator: (_, value) => {
              if (!value || isValidUrl(value)) return Promise.resolve();
              return Promise.reject(new Error('Please enter a valid URL'));
            }
          }
        ]}
      >
        <Input 
          onChange={handleInputChange('projectWebsite')}
          placeholder="https://project-website.com"
        />
      </Form.Item>

      <Form.Item 
        label="Telegram Link (optional)" 
        name="telegramLink"
        rules={[
          { required: false },
          { validator: (_, value) => {
              if (!value || isValidUrl(value)) return Promise.resolve();
              return Promise.reject(new Error('Please enter a valid URL'));
            }
          }
        ]}
      >
        <Input 
          onChange={handleInputChange('telegramLink')}
          placeholder="https://t.me/projectgroup"
        />
      </Form.Item>

      <Form.Item 
        label="Discord Link (optional)" 
        name="discordLink"
        rules={[
          { required: false },
          { validator: (_, value) => {
              if (!value || isValidUrl(value)) return Promise.resolve();
              return Promise.reject(new Error('Please enter a valid URL'));
            }
          }
        ]}
      >
        <Input 
          onChange={handleInputChange('discordLink')}
          placeholder="https://discord.gg/project"
        />
      </Form.Item>
      <Form.Item 
        label="Banner Header URL (optional)" 
        name="bannerHeaderUrl"
        rules={[
          { required: false },
          { validator: (_, value) => {
              if (!value || isValidUrl(value)) {
                return Promise.resolve();
              }
              return Promise.reject(new Error('Please enter a valid URL'));
            }
          }
        ]}
      >
        <Input onChange={handleInputChange('bannerHeaderUrl')} />
        {isImageUrl(contentState.bannerHeaderUrl) && (
          <div style={{ marginTop: 12 }}>
            <img
              src={contentState.bannerHeaderUrl}
              alt="Header Banner Preview"
              style={{ maxWidth: '100%', borderRadius: 8 }}
            />
          </div>
        )}
      </Form.Item>

      <Form.Item 
        label="Banner Footer URL (optional)" 
        name="bannerFooterUrl"
        rules={[
          { required: false },
          { validator: (_, value) => {
              if (!value || isValidUrl(value)) {
                return Promise.resolve();
              }
              return Promise.reject(new Error('Please enter a valid URL'));
            }
          }
        ]}
      >
        <Input onChange={handleInputChange('bannerFooterUrl')} />
        {isImageUrl(contentState.bannerFooterUrl) && (
          <div style={{ marginTop: 12 }}>
            <img
              src={contentState.bannerFooterUrl}
              alt="Footer Banner Preview"
              style={{ maxWidth: '100%', borderRadius: 8 }}
            />
          </div>
        )}
      </Form.Item>
    </Form>
  );
};

export default NewListingEmailForm;
