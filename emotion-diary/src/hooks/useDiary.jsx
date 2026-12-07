import { useContext, useState, useEffect } from "react";
import { DiaryStateContext } from "../App";
import { useNavigate } from "react-router-dom";

// 커스텀 훅
const useDiary = (id) => {
  const data = useContext(DiaryStateContext);
  const [curDiaryItem, setCurDiaryItem] = useState();
  const nav = useNavigate();

  useEffect(() => {
    // 마운트 완료시+ id가 바뀔 때마다 실행되는 코드
    const currentDiaryItem = data.find(
      (item) => String(item.id) === String(id),
    );

    if (!currentDiaryItem) {
      window.alert("존재하지 않는 일기입니다.");
      nav("/", { replace: true });
    }

    // 경고창 무시해도 되는데 신경쓰인다면 eslint rules 설정에 "react-hooks/set-state-in-effect": "off", 추가
    // useEffect안에서 setState 호출시 정상 작동은 하지만, 성능 이슈나 무한 렌더링을 유발할 가능성이 있다는 경고
    setCurDiaryItem(currentDiaryItem);
  }, [id]); // 24년 11월에 useNavigate가 동기 -> 비동기로 바뀜

   return curDiaryItem; // 마운트 되기 전에 useDiary 호출시 curDiaryItem는 초기값인 undefined임
};

export default useDiary;