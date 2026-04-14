import { Card, Col, List, Row, Typography } from 'antd'

const jsxUsedReferences = [Card, Col, List, Row, Typography]

const topPages = [
  '랜딩 페이지',
  '상품 목록',
  '결제 페이지',
  '회원가입',
  '프로모션',
]

function AnalyticsPage() {
  void jsxUsedReferences
  return (
    <>
      <Typography.Title level={3}>분석</Typography.Title>
      <Row gutter={[16, 16]}>
        <Col xs={24} lg={12}>
          <Card title="인기 페이지">
            <List
              dataSource={topPages}
              renderItem={(item, index) => <List.Item>{`${index + 1}. ${item}`}</List.Item>}
            />
          </Card>
        </Col>
        <Col xs={24} lg={12}>
          <Card title="트래픽 요약">
            신규 유저 비중 58%, 재방문 유저 비중 42%로 안정적인 성장세를 보이고 있습니다.
          </Card>
        </Col>
      </Row>
    </>
  )
}

export default AnalyticsPage
