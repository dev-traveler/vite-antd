import { Layout, Menu, Typography, Badge } from 'antd'
import {
  AppstoreOutlined,
  HomeOutlined,
  BarChartOutlined,
  SettingOutlined,
} from '@ant-design/icons'
import styled from 'styled-components'
import { Link, Route, Routes, useLocation } from 'react-router-dom'
import OverviewPage from './pages/OverviewPage'
import AnalyticsPage from './pages/AnalyticsPage'
import SettingsPage from './pages/SettingsPage'

const { Sider, Header, Content } = Layout

const AppLayout = styled(Layout)`
  min-height: 100vh;
`

const StyledSider = styled(Sider)`
  background: #0d1117 !important;
`

const Brand = styled.div`
  height: 64px;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 0 20px;
  color: #ffffff;
  font-weight: 600;
  font-size: 1rem;
  letter-spacing: 0.2px;
`

const StyledHeader = styled(Header)`
  background: #fff;
  padding: 0 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid #f0f0f0;
`

const MainContent = styled(Content)`
  margin: 24px;
`

const menuItems = [
  { key: '/', label: <Link to="/">개요</Link>, icon: <HomeOutlined /> },
  { key: '/analytics', label: <Link to="/analytics">분석</Link>, icon: <BarChartOutlined /> },
  { key: '/settings', label: <Link to="/settings">설정</Link>, icon: <SettingOutlined /> },
]

const jsxUsedReferences = [
  Menu,
  Typography,
  Badge,
  AppstoreOutlined,
  HomeOutlined,
  BarChartOutlined,
  SettingOutlined,
  Link,
  Route,
  Routes,
  OverviewPage,
  AnalyticsPage,
  SettingsPage,
  AppLayout,
  StyledSider,
  Brand,
  StyledHeader,
  MainContent,
]

function App() {
  void jsxUsedReferences
  const location = useLocation()

  return (
    <AppLayout>
      <StyledSider width={240}>
        <Brand>
          <AppstoreOutlined />
          Starter Dashboard
        </Brand>
        <Menu
          mode="inline"
          selectedKeys={[location.pathname]}
          items={menuItems}
          theme="dark"
        />
      </StyledSider>
      <Layout>
        <StyledHeader>
          <Typography.Title level={4} style={{ margin: 0 }}>
            Left Sidebar Dashboard
          </Typography.Title>
          <Badge count={3} showZero>
            <Typography.Text>알림</Typography.Text>
          </Badge>
        </StyledHeader>
        <MainContent>
          <Routes>
            <Route path="/" element={<OverviewPage />} />
            <Route path="/analytics" element={<AnalyticsPage />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Routes>
        </MainContent>
      </Layout>
    </AppLayout>
  )
}

export default App
