
const Btn = ({ text, icon, onClick }: { text: string, icon: JSX.Element, onClick: React.MouseEventHandler<HTMLButtonElement> | undefined }) => {
  return (
    <button onClick={onClick} className='flex gap-2 items-center px-3 py-0.5 rounded-md bg-secondary text-background'>
      {icon}
      {/* <small>unread yet</small> */}
      <b className=' uppercase'>{text}</b>
    </button>
  )
}

export default Btn