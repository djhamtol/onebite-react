import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from "react-router-dom"; // BrowserRouter import

createRoot(document.getElementById('root')).render(
  <BrowserRouter> {/* 브라우저의 현재 주소를 저장하고 감지 */}
    {/* 컴포넌트들은 페이지 라우팅과 관련된 데이터들을 context를 통해 공급받게 됨. */}
    {/* 모든 컴포넌트들이 브라우저 주소를 사용하고 주소 변경을 감지할 수도 있다. */}
    <App /> 
  </BrowserRouter>
)
