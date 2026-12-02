import "./App.css";
import { Routes, Route, Link, useNavigate } from "react-router-dom";
import Home from "./pages/Home";
import Diary from "./pages/Diary";
import New from "./pages/New";
import Notfound from "./pages/Notfound";

import { getEmotionImage } from "./util/get-emotion-image";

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
        {/* <div>
          이미지 렌더링 - 방법1. 이미지를 pubilc 폴더 안에 넣고 경로를 통해 불러오기
          pubilc폴더 안 파일은 public생략하고 /파일명 만 쓰면 된다.
          <img src={"/emotion1.png"} />
          <img src={"/emotion2.png"} />
          <img src={"/emotion3.png"} />
          <img src={"/emotion4.png"} />
          <img src={"/emotion5.png"} />
        </div> */}

        <div>
          {/* 이미지 렌더링 - 방법2. 이미지를 assets 폴더 안에 넣고 import해서 불러오기 */}
          <img src={getEmotionImage(1)} />
          <img src={getEmotionImage(2)} />
          <img src={getEmotionImage(3)} />
          <img src={getEmotionImage(4)} />
          <img src={getEmotionImage(5)} />
        </div>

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
        <Route path="/diary/:id" element={<Diary />} />{" "}
        {/* path에 URL Parameter 포함 */}
        <Route path="*" element={<Notfound />} />{" "}
      </Routes>
    </>
  );
}

export default App;
