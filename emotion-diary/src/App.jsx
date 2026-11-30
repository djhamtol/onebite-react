import "./App.css";
import { Routes, Route } from "react-router-dom"; // Routes, Route import
import Home from "./pages/Home";
import Diary from "./pages/Diary";
import New from "./pages/New";
import Notfound from "./pages/Notfound";

// 1. "/": 모든 일기를 조회하는 Home 페이지
// 2. "/new": 새로운 일기를 작성하는 New 페이지
// 3. "/diary": 일기를 상세히 조회하는 diary 페이지
function App() {
  return (
    <>
      {/* 주의1. Routes 밖에 배치된 요소들은 페이지 라우팅과 관련없이 모든 페이지에 렌더링됨. (공통 요소) */}
      <div>Hello</div>

      {/* 위에서부터 순서대로 url 경로와 일치하는 path를 찾고 해당 컴포넌트를 렌더링한다. */}
      <Routes> 
        {/* 주의2. <div></div>같은 Routes 안에 Route 외 다른 요소를 작성하면 에러 발생 */}
        <Route path="/" element={<Home />} />
        <Route path="/new" element={<New />} />
        <Route path="/diary" element={<Diary />} />
        <Route path="*" element={<Notfound />} />{" "}
        {/* swich문의 defalut와 같은 것. url에 맞는 path가 없으면 path="*"를 가진 컴포넌트 렌더링. */}
      </Routes>
    </>
  );
}

export default App;
