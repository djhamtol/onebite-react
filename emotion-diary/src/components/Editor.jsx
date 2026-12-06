import "./Editor.css";
import EmotionItem from "./EmotionItem";
import Button from "./Button.jsx";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const emotionList = [
  {
    emotionId: 1,
    emotionName: "완전 좋음",
  },
  {
    emotionId: 2,
    emotionName: "좋음",
  },
  {
    emotionId: 3,
    emotionName: "그럭저럭",
  },
  {
    emotionId: 4,
    emotionName: "나쁨",
  },
  {
    emotionId: 5,
    emotionName: "끔찍함",
  },
];

const getStringedDate = (targetDate) => {
  // 날짜 -> YYYY-MM-DD
  let year = targetDate.getFullYear();
  let month = targetDate.getMonth() + 1;
  let date = targetDate.getDate();

  if (month < 10) {
    month = `0${month}`;
  }
  if (date < 10) {
    date = `0${date}`;
  }

  return `${year}-${month}-${date}`;
};

const Editor = ({ initData, onSubmit }) => {
  const [input, setInput] = useState({
    createdDate: new Date(),
    emotionId: 3,
    content: "",
  });

  const nav = useNavigate();

  // 일기 수정 화면에서는 그 일기의 내용이 세팅 되어 있어야 하므로
  // 초기 데이터 세팅
  useEffect(() => {
    if (initData) {
      setInput({
        ...initData,
        createdDate: new Date(Number(initData.createdDate)),
      });
    }
  }, [initData]);

  const onChangeInput = (e) => {
    console.log(e.target.name); // 어떤 요소에 입력이 들어온건지
    console.log(e.target.value); // 입력된 값이 무엇인지

    let name = e.target.name;
    let value = e.target.value;

    if (name === "createdDate") {
      value = new Date(value);
    }

    setInput({
      ...input,
      // [e.target.name]: e.target.value, // 문자열이 저장돼서 Date 객체로 바꿔줘야 함
      [name]: value,
    });
  };

  const onClickSubmitButton = () => {
    onSubmit(input);
  };

  return (
    <div className="Editor">
      <section className="date_section">
        <h4>오늘의 날짜</h4>
        {/* input은 Date객체로 설정된 value를 인식하지 못한다. */}
        {/* value={input.createdDate} 적용 안됨 */}
        {/* 문자열로 변환해서 넣어줘야 함. */}
        <input
          name="createdDate"
          onChange={onChangeInput}
          value={getStringedDate(input.createdDate)}
          type="date"
        />
      </section>
      <section className="emotion_section">
        <h4>오늘의 감정</h4>
        <div className="emotion_list_wrapper">
          {emotionList.map((item) => (
            <EmotionItem
              onClick={() =>
                onChangeInput({
                  target: {
                    name: "emotionId",
                    value: item.emotionId,
                  },
                })
              } // 컴포넌트 옆 이벤트 핸들러는 props일 뿐이고 이벤트 실행은 EmotionItem가 props를 받아 이벤트 등록을 해야 실행된다.
              key={item.emotionId}
              {...item}
              isSelected={item.emotionId === input.emotionId}
            />
          ))}
        </div>
      </section>
      <section className="content_section">
        <h4>오늘의 일기</h4>
        <textarea
          name="content"
          value={input.content}
          onChange={onChangeInput}
          placeholder="오늘은 어땠나요?"
        ></textarea>
      </section>
      <section className="button_section">
        <Button onClick={() => nav(-1)} text={"취소하기"} />
        <Button
          // App.jsx에서 선언한 onCreate를 바로 가져와 작성완료 버튼 클릭시 새 일기 데이터를 생성하면 된다고 생각할 수 있지만
          // Editor 컴포넌트는 New 페이지에서만 쓰는 게 아니라 Edit 페이지에서도 써야 된다.
          // New 페이지에서의 작성 완료 버튼은 Create가 맞지만 Edit 페이지에서의 작성 완료 버튼은 Update 역할을 해야 한다.
          // 그러므로 Editor 컴포넌트에서는 매개체 역할을 하는 새 함수 onClickSubmitButton를 만들어
          // New 페이지에서는 onClickSubmitButton을 onCreate와 연결하고
          // Edit 페이지에서는 onClickSubmitButton을 onUpdate와 연결 시켜 다른 역할을 하도록 한다.
          onClick={onClickSubmitButton}
          text={"작성완료"}
          type={"POSITIVE"}
        />
      </section>
    </div>
  );
};

export default Editor;
