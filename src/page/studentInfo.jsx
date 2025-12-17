import stu from '../data/student.json'

export default function StudentInfo() {
  return (
    <>
        <h1>학생정보 입력 페이지</h1>

        <table>
            <thead>
                <tr>
                    <th>이름</th>
                    <th>나이</th>
                    <th>이메일</th>
                    <th>지역</th>
                </tr>
            </thead>
            <tbody>
                {stu.student.map(stu => {
                    return (
                        <tr>
                            <td>{stu.name}</td>
                            <td>{stu.age}</td>
                            <td>{stu.email}</td>
                            <td>{stu.region}</td>
                        </tr>
                    )
                })}
            </tbody>
        </table>
        
    </>
  )
}