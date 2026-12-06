import { useParams, useNavigate } from "react-router-dom";
import Header from "../components/Header.jsx";
import Button from "../components/Button.jsx";
import Editor from "../components/Editor.jsx";
import { useContext, useEffect, useState } from "react";
import { DiaryDispatchContext, DiaryStateContext } from "../App.jsx";

const Edit = () => {
  const params = useParams();
  const nav = useNavigate();
  const { onDelete, onUpdate } = useContext(DiaryDispatchContext);
  const data = useContext(DiaryStateContext);
  const [curDiaryItem, setCurDiaryItem] = useState();

  useEffect(() => {
    const currentDiaryItem = data.find(
      (item) => String(item.id) === String(params.id),
    );

    if (!currentDiaryItem) {
      window.alert("존재하지 않는 일기입니다.");
      nav("/", { replace: true });
    }

    // 경고창 무시해도 되는데 신경쓰인다면 eslint rules 설정에 "react-hooks/set-state-in-effect": "off", 추가
    // useEffect안에서 setState 호출시 정상 작동은 하지만, 성능 이슈나 무한 렌더링을 유발할 가능성이 있다는 경고
    setCurDiaryItem(currentDiaryItem);
  }, [params.id]); // 24년 11월에 useNavigate가 동기 -> 비동기로 바뀜

  const onClickDelete = () => {
    if (window.confirm("일기를 정말 삭제할까요?")) {
      onDelete(params.id);
      // 여기서의 nav 호출은 컴포넌트가 마운트 된 후 이벤트 핸들러(클릭 버튼) 동작으로 인한 nav 호출이기 때문에 잘 동작함
      nav("/", { replace: true }); // 삭제 후 홈 페이지로 이동, 뒤로 가기 금지
    }
  };

  // const getCurrentDiaryItem = () => {
  //   const currentDiaryItem = data.find(
  //     (item) => String(item.id) === String(params.id),
  //   );

  //   if (!currentDiaryItem) {
  //     window.alert("존재하지 않는 일기입니다.");
  //     nav("/", { replace: true });
  //   }

  //   return currentDiaryItem;
  // };

  // // 여기서 nav도 호출되는데, 아직 컴포넌트의 return문이 실행되기 전(마운트되기 전)이다.
  // // 확인 버튼 눌러도 경고창이 뜨면서 홈 페이지("/")로 이동을 안 함
  // // nav는 컴포넌트가 마운트 된 이후에만 동작 가능하다.
  // // React가 화면을 계산하는 과정(렌더링)에서 라우팅 상태까지 변경하면 렌더링의 순수성이 깨지고 예측하기 어려운 동작이 발생할 수 있기 때문
  // // --> useEffect 사용해서 마운트된 후에 nav를 호출하도록 작성해서 해결하기
  // const currentDiaryItem = getCurrentDiaryItem();
  // console.log(currentDiaryItem);

  const onSubmit = (input) => {
    if (window.confirm("일기를 정말 수정할까요?")) {
      onUpdate(
        params.id,
        input.createdDate.getTime(),
        input.emotionId,
        input.content,
      );

      nav("/", { replace: true });
    }
  };

  return (
    <div>
      <Header
        title={"일기 수정하기"}
        leftChild={<Button onClick={() => nav(-1)} text={"< 뒤로 가기"} />}
        rightChild={
          <Button onClick={onClickDelete} text={"삭제하기"} type={"NEGATIVE"} />
        }
      />
      <Editor initData={curDiaryItem} onSubmit={onSubmit} />
    </div>
  );
};

export default Edit;
