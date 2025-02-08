import { useEffect, useRef, useState } from 'react'
import { Trans } from 'react-i18next'
import { FaSun, FaTimesCircle } from 'react-icons/fa'
import { FiMoon } from 'react-icons/fi'
// import { FaTimesCircle, MdLightMode, MdDarkMode } from 'react-icons/all.js'


function Dialog({ onClose, title, show, setShow, setShowIndex, dark = false, children, noPadding = false }: {
  noPadding?: boolean
  show: boolean
  title?: string,
  onClose?: () => unknown,
  setShow?: React.Dispatch<React.SetStateAction<boolean>>,
  setShowIndex?: React.Dispatch<React.SetStateAction<number>>,
  children: JSX.Element | JSX.Element[] | string
  dark?: boolean
}) {
  const [darkMode, setDarkMode] = useState(dark || !!localStorage.getItem('darkMode'))
  useEffect(() => {
    localStorage.setItem('darkMode', darkMode ? ' ' : '')
  }, [darkMode])


  //todo dialog not closing


  function clickOutsideToClose(e: MouseEvent) {
    if (!e.target) return
    /* //! */// @ts-expect-error Property 'id' does exist on type 'EventTarget'
    if (e.target.id === 'modal') {
      closeFn()
    }
  }
  function closeFn() {
    if (onClose) onClose();
    if (setShow) setShow(false); else if (setShowIndex) setShowIndex(0); else dialogRef.current!.hidden = true
    console.log("🚀 ~ closeFn ~ dialogRef.current:", dialogRef.current)

  }

  const dialogRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!dialogRef.current) return
    if (show) {
      dialogRef.current.addEventListener('click', clickOutsideToClose)
    } else {
      dialogRef.current.removeEventListener('click', clickOutsideToClose)
    }
  }, [show])
  return (
    <div
      id="modal"
      ref={dialogRef}
      className={`${show ? "fixed" : "hidden"} z-[500] inset-0 grid content-center place-items-center backdrop-blur-sm`}
    >
      <div className=" border bg-secondary-foreground rounded-xl overflow-hidden mx-4 lg:max-w-[40rem]">
        <div className={"flex items-center justify-between px-2"}>
          <button onClick={() => { setDarkMode((e) => !e) }} className="mb-1  flex gap-2 items-center">
            {!darkMode ? <FiMoon className="fill-white text-xl" /> : <FaSun className="fill-white text-xl" />}
            <small className="text-sm text-background">
              <Trans i18nKey={!darkMode ? 'dark' : 'light'} />
            </small>
          </button>
          {(setShow || setShowIndex) ? (
            <button onClick={() => {
              closeFn()
            }}
            >
              <FaTimesCircle className='fill-background' />
            </button>
          ) : ''}
        </div>
        <div className={`${darkMode
          ? ' bg-background '
          : ' bg-secondary text-background '}
        ${noPadding ? '' : 'p-4'} rounded-lg
  			[&_button]:p-2 [&_button]:rounded-lg
  			[&_a]:underline [&_a]:underline-offset-2
        max-w-6xl overflow-scroll max-h-[80svh]
        `}
        >
          <span className='inline-block py-3'> {title} </span>
          {children}
          <div className={"border-t mt-4"}>
            <button onClick={() => {
              closeFn()
            }} className='block float-end underline'>
              <span>
                close
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dialog
