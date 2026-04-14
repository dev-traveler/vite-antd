import { Card, Col, Progress, Row, Statistic, Typography } from 'antd'

const jsxUsedReferences = [Card, Col, Progress, Row, Statistic, Typography]

function OverviewPage() {
  void jsxUsedReferences
  return (
    <>
      <Typography.Title level={3}>대시보드 개요</Typography.Title>
      <Row gutter={[16, 16]}>
        <Col xs={24} md={8}>
          <Card>
            <Statistic title="오늘 방문자" value={1240} />
          </Card>
        </Col>
        <Col xs={24} md={8}>
          <Card>
            <Statistic title="전환율" value={23.4} suffix="%" />
          </Card>
        </Col>
        <Col xs={24} md={8}>
          <Card>
            <Statistic title="활성 세션" value={89} />
          </Card>
        </Col>
        <Col span={24}>
          <Card title="월간 목표 진행률">
            <Progress percent={72} status="active" />
          </Card>
        </Col>
      </Row>
    </>
  )
}

export default OverviewPage
