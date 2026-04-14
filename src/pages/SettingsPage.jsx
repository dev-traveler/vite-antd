import { Button, Card, Form, Input, Switch, Typography } from 'antd'

const jsxUsedReferences = [Button, Card, Form, Input, Switch, Typography]

function SettingsPage() {
  void jsxUsedReferences
  return (
    <>
      <Typography.Title level={3}>설정</Typography.Title>
      <Card>
        <Form layout="vertical" initialValues={{ notify: true }}>
          <Form.Item label="팀 이름" name="team">
            <Input placeholder="팀 이름을 입력하세요" />
          </Form.Item>
          <Form.Item label="이메일 알림" name="notify" valuePropName="checked">
            <Switch />
          </Form.Item>
          <Button type="primary">저장</Button>
        </Form>
      </Card>
    </>
  )
}

export default SettingsPage
