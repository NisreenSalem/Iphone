import { appleImg, bagImg, searchImg } from '../utils';
import { navLists } from '../constants'

const Navbar = () => {
  return (
    <header  className='w-full py-5 sm:px-10 flex justify-between items-center px-5'>
       <nav className='flex w-full screen-max-width'>
        <img src={appleImg} alt='Apple' width={14} height={18}/>
       
 <div className='flex flex-1 justify-center max-sm:hidden'> 
    {navLists.map((list) => (
      <li key={list} className='px-5 text-sm cursor-pointer text-gray hover:text-white transition-all list-none'>{list}</li>
    ))}
 </div>

<div className='flex items-center gap-7 max-sm:justify-end max-sm:flex-1'>
    <img src={searchImg} alt='Search' width={14} height={18}/>
       <img src={bagImg} alt='Bag' width={14} height={18}/>

</div>
       </nav>
    </header>
  )
}

export default Navbar
