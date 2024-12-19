
function LoaderDots({ className = '', dotStyle = '' }: { className?: string, dotStyle?: string }) {
  return (
    <div className={`${className} [&_div]:glow-full whitespace-pre `}>
      <div className={`${dotStyle} dot animate-bounce bg-primary inline-block p-1.5 ml-1 rounded-full`}></div>
      <div className={`${dotStyle} dot animate-bounce bg-primary inline-block p-1.5 ml-1 rounded-full [animation-delay:150ms]`}></div>
      <div className={`${dotStyle} dot animate-bounce bg-primary inline-block p-1.5 ml-1 rounded-full [animation-delay:250ms]`}></div>
    </div>
  )
}

export default LoaderDots
