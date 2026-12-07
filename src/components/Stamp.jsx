import { Mark } from './Logo'

// Carimbo circular “nunes. design –” do manual de marca, girando devagar.
export default function Stamp({ className = '', size = 140 }) {
  const text = 'nunes. design – nunes. design – nunes. design – '
  return (
    <div className={`stamp ${className}`} style={{ width: size, height: size }} aria-hidden="true">
      <svg viewBox="0 0 200 200" className="stamp__ring">
        <defs>
          <path id="stamp-circle" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
        </defs>
        <circle cx="100" cy="100" r="96" fill="none" stroke="currentColor" strokeWidth="2" />
        <text className="stamp__text">
          <textPath href="#stamp-circle" textLength="488">{text}</textPath>
        </text>
      </svg>
      <Mark className="stamp__mark" />
    </div>
  )
}
