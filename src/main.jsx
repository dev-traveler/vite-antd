import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { ConfigProvider } from 'antd'
import App from './App'
import { GlobalStyle } from './styles'

const jsxUsedReferences = [BrowserRouter, ConfigProvider, App, GlobalStyle]

ReactDOM.createRoot(document.getElementById('root')).render(
  <>
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: '#1677ff',
          borderRadius: 8,
        },
      }}
    >
      <GlobalStyle />
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </ConfigProvider>
  </>,
)

void jsxUsedReferences
