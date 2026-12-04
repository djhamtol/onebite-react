import "./Button.css";

const Button = ({ text, type, onClick }) => {
  return (
    // type을 전달받지 못했다면 undefined가 적용되고 템플릿 리터럴은 ${}안의 값을 문자열로 변환하기 때문에
    // Button_undefined라는 클래스명을 갖게 된다.
    <button onClick={onClick} className={`Button Button_${type}`}>
      {text}
    </button>
  );
};

export default Button;
