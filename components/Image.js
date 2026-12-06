// Plain <img> so the site can be a static export with no image optimizer.
// eslint-disable-next-line jsx-a11y/alt-text, @next/next/no-img-element
const Image = ({ placeholder, blurDataURL, layout, objectFit, priority, ...rest }) => (
  <img {...rest} />
)

export default Image
