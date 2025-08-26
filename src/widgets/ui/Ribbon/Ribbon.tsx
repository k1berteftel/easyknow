import "./Ribbon.css"

export default function Ribbon() {
  return (
    <section className='ribbon'>
      <div className="ribbon--content">
        {Array(10).fill(0).map((_, i) => (
          <div className="ribbon--item" key={i}></div>
        ))}
      </div>
    </section>
  )
}
