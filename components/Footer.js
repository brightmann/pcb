export default function Footer() {
  return (
    <footer>
      <div className="mt-10 flex flex-col items-center">
        <div className="mb-2 text-sm text-gray-500 dark:text-gray-400">
          {`© ${new Date().getFullYear()}`}
        </div>
      </div>
    </footer>
  )
}
