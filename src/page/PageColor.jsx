import { useNavigate } from 'react-router-dom';

function PageColor({color, setColor}) {
    const navigate = useNavigate();
  return (
    <>
        <input type="button" value="다크모드" onClick={() => {
            if(color == 'black') {
                setColor('white')
            }
            else {
                setColor('black')
            }
        }} />
        <div style={{
            width: '100px',
            height: '100px',
            border: '1px solid black',
            backgroundColor: color
        }}></div>

        <input type="button" value="이제.. 홈으로..."
        
        style={{
            fontSize: '25px'
        }}
        
        onClick={() => {
            navigate('/')
        }} />
    </>
  )
}

export default PageColor