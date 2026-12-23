import { Outlet, useLocation } from 'react-router'
import Header from './Header'
import Notice from '../ui/Notice'

function Layout() {
  const location = useLocation()

  return (
    <>
      <Header />
      <main>
        <Notice key={location.key} message={location.state?.message} />
        <Outlet />
      </main>
    </>
  )
}

export default Layout