import { useState, useContext } from "react";
import { DiaryStateContext } from "../App";
import Header from "../components/Header";
import Button from "../components/Button";
import DiaryList from "../components/DiaryList";
import usePageTitle from "../hooks/usePageTitle";

// getMonthlyData를 컴포넌트 외부에 선언한 이유
// --> 필요한 데이터는 어차피 매개변수로 받아올 수 있고 가독성을 위해, 함수의 불필요한 재생성을 막기 위해 외부에 선언
const getMonthlyData = (pivotDate, data) => {
  // pivoteDate의 년,월의 1일 0시 0분 0초
  const beginTime = new Date(
    pivotDate.getFullYear(),
    pivotDate.getMonth(),
    1,
    0,
    0,
    0,
  ).getTime();

  const endTime = new Date(
    // pivoteDate의 년,월+1의 0일 23시 59분 59초
    // 다음 달의 0일은 전 달의 마지막 일 ex) 11/0은 10/31
    pivotDate.getFullYear(),
    pivotDate.getMonth() + 1,
    0,
    23,
    59,
    59,
  ).getTime();

  return data.filter(
    // pivotDate가 속한 월에 해당하는 일기 데이터만 뽑기
    // pivotDate 기준으로 월별 일기 데이터 필터링
    (item) => beginTime <= item.createdDate && item.createdDate <= endTime,
  );
};

// 헤더 기능 + 월별로 일기 데이터 필터링 기능 담당
// 실제 렌더링을 담당하는 컴포넌트에 데이터만 쏙 넘겨주기
const Home = () => {
  const data = useContext(DiaryStateContext);
  const [pivotDate, setPivotDate] = useState(new Date());
  usePageTitle("감정 일기장");

  // pivotDate 기준으로 월별 일기 데이터 필터링
  // 리렌더링시마다 getMonthlyData()호출하고 monthlyData에 저장
  const monthlyData = getMonthlyData(pivotDate, data);
  console.log(monthlyData);

  // 한 달 뒤로 미룬 새 Date객체로 pivotDate 변경
  const onIncreaseMonth = () => {
    setPivotDate(new Date(pivotDate.getFullYear(), pivotDate.getMonth() + 1));
  };

  const onDecreaseMonth = () => {
    setPivotDate(new Date(pivotDate.getFullYear(), pivotDate.getMonth() - 1));
  };

  return (
    <div>
      <Header
        title={`${pivotDate.getFullYear()}년 ${pivotDate.getMonth() + 1}월`}
        leftChild={<Button onClick={onDecreaseMonth} text={"<"} />}
        rightChild={<Button onClick={onIncreaseMonth} text={">"} />}
      />

      {/* DiaryList에 월별 필터링된 일기 데이터(monthlyData)를 props로 전달 */}
      <DiaryList data={monthlyData} />
    </div>
  );
};

export default Home;
