const Tag = ({ text }) => {
  return (
    <span className="mt-2 mr-3 rounded-lg border border-primary-500 py-1 px-3 text-sm font-medium uppercase text-primary-500">
      {text.split(' ').join('-')}
    </span>
  )
}

export default Tag
