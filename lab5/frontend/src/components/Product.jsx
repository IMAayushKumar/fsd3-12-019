function Product({ title, thumbnail, price, rating, description }) {
  return (
    <article className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
      <img
        className="h-52 w-full object-contain p-4"
        src={thumbnail}
        alt={title}
        loading="lazy"
      />
      <div className="space-y-2 p-4">
        <h2 className="text-lg font-semibold">{title}</h2>
        <p className="text-sm text-gray-600">{description}</p>
        <div className="flex items-center justify-between">
          <span className="font-bold">${price.toFixed(2)}</span>
          <span aria-label={`Rating: ${rating} out of 5`}>★ {rating}</span>
        </div>
      </div>
    </article>
  )
}

export default Product