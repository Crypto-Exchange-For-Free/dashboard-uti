import { Card, Col, Row, Statistic } from 'antd';
import TopCardStatisticStyle from './styles/TopCardStatistic.Style';
type statisticPropsType = {
  title: string;
  value: number | string;
  color: string;
};
type Props = {
  isLoading: boolean;
  statistic_1: statisticPropsType;
  statistic_2: statisticPropsType;
  suffix?: string;
  prefix?: string;
};

const TopCardStatistic = ({
  isLoading,
  statistic_1,
  statistic_2,
  prefix = '',
  suffix = '',
}: Props) => {
  return (
    <TopCardStatisticStyle>
      <div>
        <Row gutter={16}>
          <Col span={12}>
            <Card bordered={false}>
              <Statistic
                loading={isLoading}
                suffix={suffix ? suffix : ''}
                prefix={prefix ? prefix : ''}
                title={statistic_1.title}
                value={statistic_1.value}
                valueStyle={{ color: statistic_1.color, fontSize: '30px' }}
              />
            </Card>
          </Col>
          <Col span={12}>
            <Card bordered={false}>
              <Statistic
                loading={isLoading}
                suffix={suffix ? suffix : ''}
                prefix={prefix ? prefix : ''}
                title={statistic_2.title}
                value={statistic_2.value}
                valueStyle={{ color: statistic_2.color, fontSize: '30px' }}
              />
            </Card>
          </Col>
        </Row>
      </div>
    </TopCardStatisticStyle>
  );
};
export default TopCardStatistic;
