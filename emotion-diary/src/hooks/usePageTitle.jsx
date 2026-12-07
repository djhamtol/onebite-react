import { useEffect } from "react";

const usePageTitle = (title) => {
  // index.html에 있는 title명을 페이지마다 다른 타이틀로 바꾸기
  useEffect(() => {
    // dom 요소를 캐싱할 때는 관례상 $요소명 으로
    const $title = document.getElementsByTagName("title")[0];
    $title.innerText = title;
  }, [title]);
}

export default usePageTitle;