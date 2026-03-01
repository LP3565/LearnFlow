const AppLogo = ({ collapsed }: { collapsed?: boolean }) => {
  return (
    <div className='flex items-center justify-center w-full p-4 gap-2'>
      <div className='flex justify-center items-center size-8 rounded-lg bg-primary text-primary-foreground'>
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

      {!collapsed && <div className='text-primary flex-1'>LearnFlow</div>}
    </div>
  )
}

export default AppLogo
