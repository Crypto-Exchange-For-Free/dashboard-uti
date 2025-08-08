import React, { useState, useMemo, useCallback } from 'react';
import {
  Card,
  Table,
  Typography,
  Input,
  Button,
  Row,
  Col,
  Alert,
  Modal,
  Divider,
} from 'antd';
import {
  SearchOutlined,
  MailOutlined,
  FilterOutlined,
  ReloadOutlined,
  EyeOutlined,
} from '@ant-design/icons';
import { useFetchTemplates } from '@/hooks/email/list/useFetchTemplates';
import { EmailTemplate } from '@/hooks/email/model';
import type { TableProps } from 'antd';

const { Title, Text } = Typography;

const EmailTemplates: React.FC = () => {
  // State for filters
  const [subjectFilter, setSubjectFilter] = useState<string>('');

  // State for modal
  const [modalVisible, setModalVisible] = useState<boolean>(false);
  const [selectedTemplate, setSelectedTemplate] =
    useState<EmailTemplate | null>(null);

  // Fetch templates data
  const {
    data: templates,
    isLoading,
    error,
    refetch,
  } = useFetchTemplates<EmailTemplate[]>();

  // Apply filters with memoization
  const filteredTemplates = useMemo(() => {
    if (!templates?.length) return [];

    return templates.filter((template) => {
      const subjectMatch =
        !subjectFilter ||
        template.subject.toLowerCase().includes(subjectFilter.toLowerCase());
      
      return subjectMatch;
    });
  }, [templates, subjectFilter]);

  // Modal handlers
  const handleViewTemplate = useCallback((template: EmailTemplate) => {
    setSelectedTemplate(template);
    setModalVisible(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setModalVisible(false);
  }, []);

  // Filter handler functions
  const handleSubjectFilterChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setSubjectFilter(e.target.value);
    },
    []
  );

  const handleRefresh = useCallback(() => {
    refetch();
  }, [refetch]);

  const resetFilters = useCallback(() => {
    setSubjectFilter('');
  }, []);

  // Table columns definition
  const columns = useMemo<TableProps<EmailTemplate>['columns']>(
    () => [
      {
        title: 'Subject',
        dataIndex: 'subject',
        key: 'subject',
        render: (text: string) => (
          <Text ellipsis={{ tooltip: text }}>{text}</Text>
        ),
        sorter: (a: EmailTemplate, b: EmailTemplate) =>
          a.subject.localeCompare(b.subject),
      },
      {
        title: 'Created At',
        dataIndex: 'createdAt',
        key: 'createdAt',
        render: (date: string) => new Date(date).toLocaleDateString(),
        sorter: (a: EmailTemplate, b: EmailTemplate) =>
          new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
      },
      {
        title: 'Actions',
        key: 'actions',
        width: 120,
        render: (_, record) => (
          <Button
            type='primary'
            icon={<EyeOutlined />}
            size='small'
            onClick={() => handleViewTemplate(record)}
          >
            View
          </Button>
        ),
      },
    ],
    [handleViewTemplate]
  );

  // Handle error state
  if (error) {
    return (
      <Alert
        message='Error Loading Templates'
        description='Failed to load email templates. Please try again later.'
        type='error'
        showIcon
      />
    );
  }

  // Filter reset button disabled state
  const isResetDisabled = !subjectFilter;

  return (
    <div className='email-templates-container' style={{ padding: 24 }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 24,
        }}
      >
        <Title level={2}>
          <MailOutlined /> Email Templates
        </Title>
        <Button
          icon={<ReloadOutlined />}
          onClick={handleRefresh}
          loading={isLoading}
        >
          Refresh
        </Button>
      </div>

      {/* Filter section */}
      <Card style={{ marginBottom: 16 }}>
        <Row gutter={16} align='middle'>
          <Col xs={24} sm={24} md={21} lg={21}>
            <Input
              placeholder='Filter by subject'
              value={subjectFilter}
              onChange={handleSubjectFilterChange}
              prefix={<SearchOutlined />}
              allowClear
            />
          </Col>
          <Col xs={24} sm={24} md={3} lg={3} style={{ textAlign: 'right' }}>
            <Button
              icon={<FilterOutlined />}
              onClick={resetFilters}
              disabled={isResetDisabled}
            >
              Reset
            </Button>
          </Col>
        </Row>
      </Card>

      {/* Templates table */}
      <Card>
        <Table<EmailTemplate>
          columns={columns}
          dataSource={filteredTemplates}
          rowKey='id'
          pagination={{
            defaultPageSize: 10,
            showSizeChanger: true,
            pageSizeOptions: ['10', '20', '50'],
            showTotal: (total, range) =>
              `${range[0]}-${range[1]} of ${total} templates`,
          }}
          loading={isLoading}
          bordered
          size='middle'
          scroll={{ x: 'max-content' }}
          summary={(pageData) => {
            const showFilterInfo =
              filteredTemplates.length !== (templates?.length || 0);
            return (
              <Table.Summary fixed>
                <Table.Summary.Row>
                  <Table.Summary.Cell index={0} colSpan={3}>
                    <Text type='secondary'>
                      Total templates: {pageData.length}{' '}
                      {showFilterInfo &&
                        templates &&
                        `(filtered from ${templates.length})`}
                    </Text>
                  </Table.Summary.Cell>
                </Table.Summary.Row>
              </Table.Summary>
            );
          }}
        />
      </Card>

      {/* Template Content Modal */}
      <Modal
        title={selectedTemplate?.subject || 'Template Preview'}
        open={modalVisible}
        onCancel={handleCloseModal}
        footer={[
          <Button key='close' onClick={handleCloseModal}>
            Close
          </Button>,
        ]}
        width={800}
      >
        {selectedTemplate && (
          <div className='template-details'>
            <div className='template-info' style={{ marginBottom: 16 }}>
              <Row gutter={[16, 16]}>
                <Col span={24}>
                  <Text strong>Subject: </Text>
                  <Text>{selectedTemplate.subject}</Text>
                </Col>
                <Col span={12}>
                  <Text strong>Created: </Text>
                  <Text>
                    {new Date(selectedTemplate.createdAt).toLocaleString()}
                  </Text>
                </Col>
                <Col span={12}>
                  <Text strong>Updated: </Text>
                  <Text>
                    {new Date(selectedTemplate.updatedAt).toLocaleString()}
                  </Text>
                </Col>
              </Row>
            </div>
            <Divider />
            <div
              className='template-preview'
            
            >
              <div
                dangerouslySetInnerHTML={{
                  __html: selectedTemplate.contentHtml,
                }}
              />
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default EmailTemplates;
