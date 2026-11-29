import "./App.css";
import {
  useState,
  useRef,
  useReducer,
  useCallback,
  createContext,
} from "react";
import Header from "./components/Header";
import Editor from "./components/Editor";
import List from "./components/List";

const mockData = [
  {
    id: 0,
    isDone: false,
    content: "React 공부하기",
    date: new Date().getTime(),
  },
  {
    id: 1,
    isDone: false,
    content: "빨래하기",
    date: new Date().getTime(),
  },
  {
    id: 2,
    isDone: false,
    content: "노래 연습하기",
    date: new Date().getTime(),
  },
];

function reducer(state, action) {
  switch (action.type) {
    case "CREATE":
      return [action.data, ...state];
    case "UPDATE":
      return state.map((item) =>
        item.id === action.targetId ? { ...item, isDone: !item.isDone } : item,
      );
    case "DELETE":
      return state.filter((item) => item.id !== action.targetId);
    default:
      return state;
  }
}

// Context 객체 생성
// 리렌더링마다 생성하는 것은 불필요하므로 컴포넌트 밖에 선언.
// Context 객체의 프로퍼티 중 데이터 공급 수단인 Provider만 알고 있으면 된다.
// Provider는 컴포넌트다.
export const TodoContext = createContext();
console.log(TodoContext);

function App() {
  const [todos, dispatch] = useReducer(reducer, mockData);
  const idRef = useRef(3);

  const onCreate = useCallback((content) => {
    dispatch({
      type: "CREATE",
      data: {
        id: idRef.current++,
        isDone: false,
        content: content,
        date: new Date().getTime(),
      },
    });
  }, []);

  const onUpdate = useCallback((targetId) => {
    dispatch({
      type: "UPDATE",
      targetId: targetId,
    });
  }, []);

  // useCallback 미적용 함수
  // const onDelete = (targetId) => {
  //   dispatch({
  //     type: "DELETE",
  //     targetId: targetId,
  //   });
  // };

  // useCallback(()=>{
  // // 최적화 시키고 싶은 함수 (메모이제이션할 함수)
  // }, []);
  // 콜백 함수를 그대로 반환해줌
  // 마운트될 때만 함수를 한 번 생성하고 리렌더링시 재생성x
  const onDelete = useCallback((targetId) => {
    dispatch({
      type: "DELETE",
      targetId: targetId,
    });
  }, []);

  return (
    <div className="App">
      <Header />
      {/* Provider 컴포넌트 아래에 있는 컴포넌트들은 Provider를 통해 TodoContext를 import만 하면 데이터를 전달받을 수 있다. */}
      <TodoContext.Provider
        value={{ /* value props로 부모로부터 데이터 전달받음 */ 
          todos,
          onCreate,
          onUpdate,
          onDelete,
        }}
      >
        <Editor />
        <List />
      </TodoContext.Provider>
    </div>
  );
}

export default App;
