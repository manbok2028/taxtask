import { NavLink } from 'react-router'

function Header() {
  return (
    <header>
      <h1>TaxTask 세무 신고 일정 관리</h1>
      <nav>
        <NavLink to="/" end>대시보드</NavLink>
        {' | '}
        <NavLink to="/tasks" end>업무 목록</NavLink>
        {' | '}
        <NavLink to="/tasks/new">업무 등록</NavLink>
      </nav>
    </header>
  )
}

export default Header