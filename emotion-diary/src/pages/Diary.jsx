import { useParams, useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Button from "../components/Button";
import Viewer from "../components/Viewer";
import useDiary from "../hooks/useDiary";
import { getStringedDate } from "../util/get-stringed-date";
import usePageTitle from "../hooks/usePageTitle";

const Diary = () => {
  const params = useParams();
  const nav = useNavigate();
  usePageTitle(`${params.id}번 일기`);

  // Diary 컴포넌트 마운트 전에는 curDiaryItem이 undefined임. 마운트 되고 나서 set함수로 인해 데이터가 들어가고 리렌더링.
  // 마운트 전에 useDiary를 호출했으니까 리턴값은 undefined. undefined에 대한 처리도 필요.
  // 이 useDiary호출 코드로 인해 이 시점에서 useDiary 실행 + 마운트 완료시 useDiary내 useEffect의 콜백 함수 실행돼서 set함수로 인해 리렌더링되고 useDiary 한 번 더 호출
  const curDiaryItem = useDiary(params.id); // 함수 호출
  console.log(curDiaryItem); // 2번 출력 됨 // 초기값인 undefined, 변경된 새 데이터

  // curDiaryItem가 undefined일 경우
  if (!curDiaryItem) {
    return <div>데이터 로딩 중...</div>;
  }

  // curDiaryItem가 undefined가 아닐 경우 데이터 꺼내 쓰면 됨
  const { createdDate, emotionId, content } = curDiaryItem;
  const title = getStringedDate(new Date(createdDate));

  return (
    <div>
      <Header
        title={`${title} 기록`}
        leftChild={<Button onClick={() => nav(-1)} text={"< 뒤로 가기"} />}
        rightChild={
          <Button onClick={() => nav(`/edit/${params.id}`)} text={"수정하기"} />
        }
      />
      <Viewer emotionId={emotionId} content={content} />
    </div>
  );
};

export default Diary;
