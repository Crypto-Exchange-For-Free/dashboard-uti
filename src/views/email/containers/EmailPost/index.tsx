import React, { useState } from 'react';
import { Button, Form, Select, Modal, notification } from 'antd';
import { MailOutlined } from '@ant-design/icons';

import { useCreateTemplate } from '@/hooks/email/list/useCreateTemplate';
import { EmailRole } from '@/hooks/announcement/types/email';
import { announcementEmailBodies, AnnouncementEmailKey, AnnouncementEmailMap, AnnouncementEmailNewListing, initEmailNewListingContent } from '../../constants';
import NewListingEmailForm from './templates/NewListingEmailForm';


const { Option } = Select;

export interface InitEmailPostState {
  role: EmailRole;
  contentState: AnnouncementEmailMap;
  category: AnnouncementEmailKey;
}

const initEmailPostState: InitEmailPostState = {
  role: 'member',
  contentState: {
    [AnnouncementEmailKey.NEW_LISTINGS]: initEmailNewListingContent,
  },
  category: AnnouncementEmailKey.NEW_LISTINGS,
};

export default function EmailPost() {
  const emailMutation = useCreateTemplate();
  const [state, setState] = useState<InitEmailPostState>(initEmailPostState);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const setChangeKey = (key: any, value: any) => {
    setState((prev) => ({
      ...prev,
      contentState: {
        ...prev.contentState,
        [state.category]: {
          ...(prev.contentState[state.category as keyof AnnouncementEmailMap] ||
            {}),
          [key]: value,
        },
      },
    }));
  };

  const generateEmailTitle = (): string => {
    const content =
      state.contentState[state.category as keyof AnnouncementEmailMap];
    switch (state.category) {
      case AnnouncementEmailKey.NEW_LISTINGS:
        const listingContent = content as AnnouncementEmailNewListing;
        return `New Token Listing: ${
          listingContent.tokenNameSymbol || 'New Token'
        }`;
      default:
        return 'Announcement';
    }
  };

  const confirmSendEmail = () => {
    const content =
      state.contentState[state.category as keyof AnnouncementEmailMap];
    const formatter =
      announcementEmailBodies[
        state.category as keyof typeof announcementEmailBodies
      ];
    if (!formatter) return;
    const fullHtml = formatter(content);
    const emailTitle = generateEmailTitle();

    emailMutation.mutate({
      subject: emailTitle,
      contentHtml: fullHtml,
    },
    {
      onSuccess: (data) => {
        notification.success({
          message: 'Email Template Created',
          description: `Template "${emailTitle}" has been successfully created.`,
          placement: 'topRight',
          duration: 4,
        });
        setIsModalOpen(false);
        setState(initEmailPostState);
      },
      onError: (error: any) => {
        notification.error({
          message: 'Failed to Create Template',
          description: error?.message || 'An unexpected error occurred. Please try again.',
          placement: 'topRight',
          duration: 6,
        });
      },
    }
  )
  };

  const renderPreviewHtml = () => {
    const content =
      state.contentState[state.category as keyof AnnouncementEmailMap];
    const formatter =
      announcementEmailBodies[
        state.category as keyof typeof announcementEmailBodies
      ];
    return formatter ? formatter(content) : '';
  };

  const renderFormByCategory = () => {
    switch (state.category) {
      case AnnouncementEmailKey.NEW_LISTINGS:
        return (
          <NewListingEmailForm
            contentState={
              state.contentState[
                state.category as keyof AnnouncementEmailMap
              ] as AnnouncementEmailNewListing
            }
            setChangeKey={setChangeKey}
          />
        );
      default:
        return <div>No template available for this category</div>;
    }
  };

  return (
    <div className='bg-white p-4 border-4'>
      <Modal
        title='📬 Email Preview'
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        onOk={confirmSendEmail}
        okText='Confirm and Send'
        width={800}
      >
        <div className='d-flex items-center justify-center' dangerouslySetInnerHTML={{ __html: renderPreviewHtml() }} />
      </Modal>

      <div className='p-2 d-flex items-center justify-between'>
        <h2>Send Email</h2>
        <Button
          icon={<MailOutlined />}
          type='primary'
          onClick={() => setIsModalOpen(true)}
          loading={emailMutation.isLoading}
        >
          Preview & Send Email
        </Button>
      </div>

      <Form layout='vertical'>
        <Form.Item label='Email Template Type'>
          <Select
            value={state.category}
            onChange={(value) => {
              setState((prev) => ({
                ...prev,
                category: value as AnnouncementEmailKey,
              }));
            }}
          >
            <Option value={AnnouncementEmailKey.NEW_LISTINGS}>
              New Token Listing
            </Option>
          </Select>
        </Form.Item>

        <Form.Item label='Recipient Role'>
          <Select
            value={state.role}
            onChange={(value) =>
              setState((prev) => ({
                ...prev,
                role: value as EmailRole,
              }))
            }
          >
            <Option value='member'>Member</Option>
            <Option value='broker'>Broker</Option>
            <Option value='trader'>Trader</Option>
          </Select>
        </Form.Item>

        {renderFormByCategory()}
      </Form>
    </div>
  );
}
