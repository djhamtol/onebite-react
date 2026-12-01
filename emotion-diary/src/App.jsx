import "./App.css";
import { Routes, Route, Link, useNavigate } from "react-router-dom";
import Home from "./pages/Home";
import Diary from "./pages/Diary";
import New from "./pages/New";
import Notfound from "./pages/Notfound";

// 1. "/": 모든 일기를 조회하는 Home 페이지
// 2. "/new": 새로운 일기를 작성하는 New 페이지
// 3. "/diary": 일기를 상세히 조회하는 diary 페이지
function App() {
  const nav = useNavigate();

  const onClickButton = () => {
    nav("/new");
  };

  return (
    <>
      <div>
        {/* 클라이언트 사이드 렌더링 - 변경이 필요한 부분만 렌더링, 쾌적*/}
        {/* React에서는 a태그 대신 Link 컴포넌트 사용해서 페이지 이동 권장됨 */}
        <Link to={"/"}>Home</Link>
        <Link to={"/new"}>New</Link>
        <Link to={"/diary"}>Diary</Link>

        {/* 서버 사이드 렌더링 - 전부 다시 렌더링, 깜빡임 */}
        <a href="/">Home</a>
        <a href="/new">New</a>
        <a href="/diary">Diary</a>
      </div>

      <button onClick={onClickButton}>New 페이지로 이동</button>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/new" element={<New />} />
        <Route path="/diary/:id" element={<Diary />} /> {/* path에 URL Parameter 포함 */}
        <Route path="*" element={<Notfound />} />{" "}
      </Routes>
    </>
  );
}

export default App;
