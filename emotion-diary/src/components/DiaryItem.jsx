import { getEmotionImage } from "../util/get-emotion-image.jsx";
import Button from "./Button";
import "./DiaryItem.css";
import { useNavigate } from "react-router-dom";

// 월별 일기 데이터 필터링(Home에서 구현) + 정렬(DiaryList에서 구현)된 최종 일기 데이터를 DiaryItem에서 실제 렌더링
const DiaryItem = ({ id, emotionId, createdDate, content }) => {
  const nav = useNavigate();

  return (
    <div className="DiaryItem">
      <div
        onClick={() => nav(`/diary/${id}`)}
        className={`img_section img_section_${emotionId}`}
      >
        <img src={getEmotionImage(emotionId)}></img>
      </div>
      <div onClick={() => nav(`/diary/${id}`)} className="info_section">
        <div className="created_date">
          {new Date(createdDate).toLocaleDateString()}
        </div>
        <div className="content">{content}</div>
      </div>
      <div className="button_section">
        <Button onClick={() => nav(`/edit/${id}`)} text={"수정하기"} />
      </div>
    </div>
  );
};

export default DiaryItem;
