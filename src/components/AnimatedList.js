'use client'

import { useEffect, useState } from 'react'
import styles from './AnimatedList.module.scss'

export default function AnimatedList({ items, isAnimating, slideKey }) {
  const [visibleItems, setVisibleItems] = useState([])
  
  // Filter out empty items
  const filteredItems = items.filter(item => item.trim() !== '')

  useEffect(() => {
    if (isAnimating) {
      // Reset animation
      setVisibleItems([])
      
      // Small delay before starting the animation
      const startDelay = 100
      
      // Stagger the appearance of each item
      filteredItems.forEach((_, index) => {
        setTimeout(() => {
          setVisibleItems(prev => [...prev, index])
        }, startDelay + (index * 120)) // 120ms stagger for faster pace
      })
    } else {
      setVisibleItems([])
    }
  }, [isAnimating, filteredItems.length, slideKey]) // Using length to avoid dependency issues

  return (
    <ul className={styles.animatedList}>
      {filteredItems.map((item, index) => (
        <li 
          key={index} 
          className={`
            ${styles.listItem} 
            ${item.startsWith('-') ? styles.subItem : ''} 
            ${visibleItems.includes(index) ? styles.visible : ''}
          `}
        >
          {item}
        </li>
      ))}
    </ul>
  )
}
