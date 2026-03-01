import { useLocation } from 'react-router-dom'
import { SwitchTransition, CSSTransition } from 'react-transition-group'
import './index.css'

const PageTransition = ({ children }: { children: React.ReactNode }) => {
  const location = useLocation()

  return (
    <SwitchTransition mode='out-in'>
      <CSSTransition key={location.key} classNames='fade' timeout={400}>
        <div className='page-transition-wrapper'>{children}</div>
      </CSSTransition>
    </SwitchTransition>
  )
}

export default PageTransition
