import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';

function Main() {
    const navigate = useNavigate();
  return (
    <>
        <h1>Main Page</h1>
        <input type="button" value="div 색갈 바꿔버리기~"
        
        style={{
            fontSize: '25px'
        }}
        
        onClick={() => {
            navigate('/pagecolor')
        }} />


        <br />
        <br />


        <input type="button" value="계산이라고는 하지만 계산안하고 바뀐 색갈 받아버리기~"

        style={{
            fontSize: '25px'
        }}

        onClick={() => {
            navigate('/calc')
        }} />

        <br />
        <br />

        <Link to="pagecolor">다크모드 페이지 이동</Link>

        <br />
        <br />

        <input type="button" value="학생정보"

        style={{
            fontSize: '25px'
        }}

        onClick={() => {
            navigate('/studentInfo')
        }} />

    </>
  )
}

export default Main