const AuthLogo = () => {
  return (
    <div className='flex justify-center md:justify-start'>
      <div className='flex items-center gap-2 font-medium'>
        <div className='bg-primary text-primary-foreground flex size-6 items-center justify-center rounded-md'>
          <svg
            xmlns='http://www.w3.org/2000/svg'
            width='24'
            height='24'
            viewBox='0 0 24 24'
            fill='none'
            stroke='currentColor'
            strokeWidth='2'
            strokeLinecap='round'
            strokeLinejoin='round'
            className='lucide lucide-gallery-vertical-end size-4'>
            <path d='M7 2h10'></path>
            <path d='M5 6h14'></path>
            <rect width='18' height='12' x='3' y='10' rx='2'></rect>
          </svg>
        </div>
        <span className='text-primary'>LearnFlow</span>
      </div>
    </div>
  )
}

export default AuthLogo
