import "./DiaryList.css";
import Button from "./Button";
import DiaryItem from "./DiaryItem";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

// data props는 월별 필터링된 일기 데이터
// DiaryList 컴포넌트에서 이 데이터를 정렬까지 시켜 DiaryItem한테 넘겨줌
const DiaryList = ({ data }) => {
  const nav = useNavigate();

  const [sortType, setSortType] = useState("latest");

  const onChangeSortType = (e) => {
    setSortType(e.target.value);
  };

  const getSortedData = () => {
    // toSorted()는 원본 배열은 그대로 두고 정렬된 새 배열을 반환해줌
    // sort()는 원본을 직접 변경
    return data.toSorted((a, b) => {
      if (sortType === "oldest") {
        return Number(a.createdDate) - Number(b.createdDate); // a-b는 오름차순 (asc, 오래된 순, 작은 값->큰 값)
      } else {
        return Number(b.createdDate) - Number(a.createdDate); // b-a는 내림차순 (desc, 최신순, 큰 값->작은 값)
      }
    });
  };

  const sortedData = getSortedData(); // 리렌더링시마다 getSortedData()호출 되면서 data가 정렬되고 sortedData에 담기

  return (
    <div className="DiaryList">
      <div className="menu_bar">
        <select onChange={onChangeSortType}>
          <option value={"latest"}>최신순</option> {/* option은 value 생략시 태그 사이 텍스트가 value로 들어가는데, 한글이므로 영어값을 value로 넣어주자 */}
          <option value={"oldest"}>오래된 순</option>
        </select>
        <Button
          onClick={() => nav("/new")}
          text={"새 일기 쓰기"}
          type={"POSITIVE"}
        ></Button>
      </div>
      <div className="list_wrapper">
        {sortedData.map((item) => (
          <DiaryItem key={item.id} {...item} />
        ))}
      </div>
    </div>
  );
};

export default DiaryList;
