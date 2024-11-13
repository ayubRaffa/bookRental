import { FaBars, FaBook, FaSearch, FaTimes } from 'react-icons/fa'
import { LuFileSearch } from 'react-icons/lu'
import { FiAlignRight } from "react-icons/fi";
import { CiSearch, CiUser } from "react-icons/ci";
import { TfiAlignLeft } from 'react-icons/tfi';
const Navbar = ({ active, setActive }: {
  active: boolean, setActive: React.Dispatch<React.SetStateAction<boolean>>
}) => {
  return (
    <nav className=" text-background  sticky top-0 py-3 px-6 z-30 bg-secondary min-h-full">
      <div className='max-w-5xl mx-auto flex flex-col gap-3'>
        <div className='flex justify-between items-center gap-6 px-2'>
          <div className='flex gap-3 items-center'>
            <button
              type="button"
              onClick={() => {
                setActive(e => !e)
              }}
              className=""
            >
              {active
                ? <FaTimes className="text-3xl" />
                : <TfiAlignLeft className=" text-3xl" />}
            </button>
            Logo
          </div>
          <div className="md:hidden">
            <Searchbox />
          </div>

          <CiUser />
        </div>
        <div className="hidden md:block">
          <Searchbox />
        </div>

      </div>


    </nav>
  )
}

export default Navbar


function Searchbox() {
  return (
    <div className="basis-full">
      <form >
        <label htmlFor="FastSearch" className=' bg-secondary-foreground flex gap-2 items-center py-1 px-2'>
          <CiSearch className='size-5' />
          <input
            className='bg-transparent'
            id='FastSearch' type="text" placeholder='search books, authors and series' />
        </label>
      </form>
    </div>
  )
}