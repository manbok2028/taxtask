import { Link } from 'react-router'

function NotFoundPage() {
  return (
    <>
      <h2>페이지를 찾을 수 없습니다.</h2>
      <Link to="/">대시보드로 가기</Link>
    </>
  )
}

export default NotFoundPage