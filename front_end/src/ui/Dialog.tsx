import { useEffect, useRef, useState } from 'react'
import { Trans } from 'react-i18next'
import { CiSun } from 'react-icons/ci'
import { FaMoon, FaSun, FaTimesCircle } from 'react-icons/fa'
import { FiMoon, FiSun } from 'react-icons/fi'
// import { FaTimesCircle, MdLightMode, MdDarkMode } from 'react-icons/all.js'


function Dialog({ show, dark = false, children, noPadding = false }: {
  noPadding?: boolean
  show: [boolean, React.Dispatch<React.SetStateAction<boolean>>]
  children: JSX.Element | JSX.Element[] | string
  dark?: boolean
}) {
  const [darkMode, setDarkMode] = useState(dark || !!localStorage.getItem('darkMode'))
  useEffect(() => {
    localStorage.setItem('darkMode', darkMode ? ' ' : '')
  }, [darkMode])



  const dialogRef = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    function clickOutsideToClose(e: MouseEvent) {
      if (!e.target) return
      if (e.target.id === 'modal') show[1](false)
    }
    if (!dialogRef.current) return
    if (show[0]) {

      dialogRef.current.addEventListener('click', clickOutsideToClose)
      dialogRef.current.showModal()
    } else {
      dialogRef.current.removeEventListener('click', clickOutsideToClose)
      dialogRef.current.close()
    }
  }, [show])
  return (
    <dialog
      id="modal"
      ref={dialogRef}
      className=" bg-slate-600 bg-opacity-40 rounded-xl scrollBar min-w-fit mx-3 md:mx-auto backdrop:bg-[#6564647e] "
    >
      <div className="max-h-full  flex items-center justify-between mx-1">
        <button onClick={() => { setDarkMode((e) => !e) }} className="mb-1 flex gap-2 items-center">
          {darkMode ? <FiMoon className="fill-white text-xl" /> : <FaSun className="fill-white text-xl" />}
          <small className="text-xs">
            <Trans i18nKey={darkMode ? 'dark' : 'light'} />
          </small>
        </button>
        {show[1] ? (
          <button onClick={() => {
            if (show[1]) show[1](false)
          }}
          >
            <FaTimesCircle />
          </button>
        ) : ''}
      </div>
      <div className={`${darkMode
        ? '[&_a]:text-cyan-400 bg-background [&_.unitSvg]:fill-white [&_.bgColor]:bg-background [&_.textColor]:text-background'
        : '[&_a]:text-cyan-700 bg-foreground text-background [&_.unitSvg]:fill-black [&_.bgColor]:bg-text [&_.textColor]:text-foreground'}
      ${noPadding ? '' : 'p-4'} rounded-lg
			[&_button]:p-2 [&_button]:px-5 [&_button]:rounded-lg
			[&_a]:underline [&_a]:underline-offset-2
      max-w-6xl
      `}
      >
        {children}
      </div>
    </dialog>
  )
}

export default Dialog
