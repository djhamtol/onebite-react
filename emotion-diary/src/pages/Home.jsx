import { useSearchParams } from "react-router-dom";

const Home = () => {
  const [params, setParams] = useSearchParams();
  // url에 /?value=hello 붙여보면 hello 출력됨
  // console.log(params.get("value"));

  return <div>Home</div>;
};

export default Home;
