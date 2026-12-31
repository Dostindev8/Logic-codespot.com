import { Children } from 'react'
import Reveal from './Reveal'

export default function Stagger({ children, className }) {
  return (
    <div className={className}>
      {Children.map(children, (child, index) => (
        <Reveal delay={index * 0.08}>{child}</Reveal>
      ))}
    </div>
  )
}
