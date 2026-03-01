import bgUrl from '#/assets/images/login/bg.png?url'

const LoginSide = () => {
  return (
    <div className='w-1/2 h-full relative'>
      <img src={bgUrl} alt='登录背景图' className='absolute inset-0 w-full h-full object-cover' />
    </div>
  )
}

export default LoginSide
