const IsOnline = () => {
  return (
    <div className="text-sm leading-none font-semibold text-brand-green">
      <div className="inline-block h-2 w-2 align-middle mr-2 rounded-xl bg-brand-green animate-ping-slow" />
      <span className="align-middle leading-none">
        сейчас онлайн
      </span>
    </div>
  )
}

export default IsOnline
