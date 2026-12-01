import { useParams } from "react-router-dom";

const Diary = () => {
  const params = useParams();
  // App.jsx에서 Diary path에 /:id 붙여야 됨 
  // url에 /100 붙여보면 100 출력됨
  console.log(params);

  return <div>{params.id}번 일기입니다 ~</div>;
};

export default Diary;
