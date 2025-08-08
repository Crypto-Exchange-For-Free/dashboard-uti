import React, { useMemo, useState } from 'react';
import { Button, Form, Modal, notification, Input } from 'antd';
import { MailOutlined } from '@ant-design/icons';
import { EditorState, convertToRaw } from 'draft-js';
import draftToHtml from 'draftjs-to-html';
import { Editor } from 'react-draft-wysiwyg';
import 'react-draft-wysiwyg/dist/react-draft-wysiwyg.css';

import { useCreateTemplate } from '@/hooks/email/list/useCreateTemplate';

interface InitEmailPostState {
  subject: string;
  body: EditorState;
  headerUrl?: string;
  bannerUrl?: string;
  footerUrl?: string;
}

const initEmailPostState: InitEmailPostState = {
  subject: '',
  body: EditorState.createEmpty(),
  headerUrl: '',
  bannerUrl: '',
  footerUrl: '',
};

export default function EmailCustom() {
  const emailMutation = useCreateTemplate();
  const [form] = Form.useForm();
  const [state, setState] = useState<InitEmailPostState>(initEmailPostState);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleChange = (key: keyof InitEmailPostState, value: any) => {
    setState((prev) => ({ ...prev, [key]: value }));
  };

  const previewHtml = useMemo(() => {
    const htmlBody = draftToHtml(convertToRaw(state.body.getCurrentContent()));
    return `
      <div style="max-width: 640px;
    margin: 0 auto;">
        ${
          state.headerUrl
            ? `<img src="${state.headerUrl}" style="max-width: 100%; margin-bottom: 16px;" />`
            : ''
        }
        ${
          state.bannerUrl
            ? `<img src="${state.bannerUrl}" style="max-width: 100%; margin-bottom: 16px;" />`
            : ''
        }
        <div>${htmlBody}</div>
        ${
          state.footerUrl
            ? `<img src="${state.footerUrl}" style="max-width: 100%; margin-top: 16px;" />`
            : ''
        }
      </div>
    `;
  }, [state]);

  const confirmSendEmail = () => {
    const emailTitle = state.subject;
    const htmlContent = draftToHtml(
      convertToRaw(state.body.getCurrentContent())
    );

    if (!emailTitle || !htmlContent || htmlContent === '<p></p>\n') {
      notification.error({
        message: 'Missing Subject or Body',
        description: 'Please enter both subject and body.',
        placement: 'topRight',
        duration: 4,
      });
      return;
    }

    emailMutation.mutate(
      {
        subject: emailTitle,
        contentHtml: previewHtml, // full layout content
      },
      {
        onSuccess: () => {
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
            description:
              error?.message ||
              'An unexpected error occurred. Please try again.',
            placement: 'topRight',
            duration: 6,
          });
        },
      }
    );
  };

  return (
    <div className='bg-white p-4 border-4'>
      {/* Preview Modal */}
      <Modal
        title='📬 Email Preview'
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        onOk={confirmSendEmail}
        okText='Confirm and Send'
        width={800}
      >
        <div
          className='email-preview'
          dangerouslySetInnerHTML={{ __html: previewHtml }}
        />
      </Modal>

      {/* Header */}
      <div className='p-2 d-flex items-center justify-between'>
        <h2>Send Custom Email</h2>
        <Button
          icon={<MailOutlined />}
          type='primary'
          onClick={() => setIsModalOpen(true)}
          loading={emailMutation.isLoading}
        >
          Preview & Send Email
        </Button>
      </div>

      {/* Form */}
      <Form layout='vertical' form={form}>
        <Form.Item label='Subject' required>
          <Input
            placeholder='Enter email subject'
            value={state.subject}
            onChange={(e) => handleChange('subject', e.target.value)}
          />
        </Form.Item>

        <Form.Item label='Banner Header URL (optional)'>
          <Input
            placeholder='https://header-image.com/banner.png'
            value={state.headerUrl}
            onChange={(e) => handleChange('headerUrl', e.target.value)}
          />
        </Form.Item>

        <Form.Item label='Banner Main URL (optional)'>
          <Input
            placeholder='https://main-banner.com/image.png'
            value={state.bannerUrl}
            onChange={(e) => handleChange('bannerUrl', e.target.value)}
          />
        </Form.Item>

        <Form.Item label='Banner Footer URL (optional)'>
          <Input
            placeholder='https://footer-banner.com/image.png'
            value={state.footerUrl}
            onChange={(e) => handleChange('footerUrl', e.target.value)}
          />
        </Form.Item>

        <Form.Item label='Body' required>
          <Editor
            editorState={state.body}
            onEditorStateChange={(editorState) =>
              handleChange('body', editorState)
            }
            toolbar={{
              options: [
                'inline',
                'blockType',
                'fontSize',
                'list',
                'textAlign',
                'link',
                'embedded',
                'emoji',
                'image',
                'remove',
                'history',
              ],
              image: {
                uploadEnabled: true,
                previewImage: true,
                alt: { present: true, mandatory: false },
              },
            }}
            editorStyle={{
              minHeight: 200,
              border: '1px solid #F1F1F1',
              padding: 10,
            }}
          />
        </Form.Item>
      </Form>
    </div>
  );
}
