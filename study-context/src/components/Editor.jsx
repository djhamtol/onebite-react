import "./Editor.css";
import { useState, useRef, useContext } from "react";
import { TodoContext } from "../App"; // TodoContext에 담은 데이터들 전달받기

const Editor = () => {
  // context객체에 있는 데이터 중 필요한 데이터만 구조 분해 할당으로 받아서 사용하기
  const { onCreate } = useContext(TodoContext);

  const [content, setContent] = useState("");
  const contentRef = useRef();

  const onChangeContent = (e) => {
    setContent(e.target.value);
  };

  const onKeydown = (e) => {
    if (e.keyCode === 13) {
      onSubmit();
    }
  };

  const onSubmit = () => {
    if (content === "") {
      // 아무것도 입력하지 않았을 때 추가x
      contentRef.current.focus();
      return;
    }
    onCreate(content);
    setContent("");
  };

  return (
    <div className="Editor">
      <input
        ref={contentRef}
        value={content}
        onKeyDown={onKeydown}
        onChange={onChangeContent}
        placeholder="새로운 Tode..."
      />
      <button onClick={onSubmit}>추가</button>
    </div>
  );
};

export default Editor;
