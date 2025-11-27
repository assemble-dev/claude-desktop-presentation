'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import Image from 'next/image'
import AnimatedList from './AnimatedList'
import styles from './Presentation.module.scss'

// Simple JSON syntax highlighter
function highlightJSON(code) {
  // Escape HTML first
  let highlighted = code
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
  
  // Highlight strings (keys and values)
  highlighted = highlighted.replace(
    /"([^"]+)"(\s*:)?/g,
    (match, content, colon) => {
      if (colon) {
        // It's a key
        return `<span class="json-key">"${content}"</span>${colon}`
      } else {
        // It's a string value
        return `<span class="json-string">"${content}"</span>`
      }
    }
  )
  
  // Highlight brackets and braces
  highlighted = highlighted.replace(/([{}[\]])/g, '<span class="json-bracket">$1</span>')
  
  // Highlight booleans and null
  highlighted = highlighted.replace(/\b(true|false|null)\b/g, '<span class="json-boolean">$1</span>')
  
  // Highlight numbers
  highlighted = highlighted.replace(/\b(\d+)\b/g, '<span class="json-number">$1</span>')
  
  return highlighted
}

export default function Presentation({ slidesData }) {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [loadedImages, setLoadedImages] = useState({})
  const [isAnimating, setIsAnimating] = useState(true)
  const [showControls, setShowControls] = useState(true)
  const [preloadedImages, setPreloadedImages] = useState(new Set())
  
  // Touch/swipe handling refs
  const touchStartX = useRef(0)
  const touchEndX = useRef(0)
  const isSwiping = useRef(false)
  const containerRef = useRef(null)
  const hideControlsTimer = useRef(null)

  const nextSlide = useCallback(() => {
    if (currentSlide < slidesData.length - 1) {
      setIsAnimating(false)
      setTimeout(() => {
        setCurrentSlide(prev => prev + 1)
        setIsAnimating(true)
      }, 50)
    }
  }, [currentSlide, slidesData.length])

  const prevSlide = useCallback(() => {
    if (currentSlide > 0) {
      setIsAnimating(false)
      setTimeout(() => {
        setCurrentSlide(prev => prev - 1)
        setIsAnimating(true)
      }, 50)
    }
  }, [currentSlide])

  // Show controls and reset hide timer
  const handleUserActivity = useCallback(() => {
    setShowControls(true)
    
    // Clear existing timer
    if (hideControlsTimer.current) {
      clearTimeout(hideControlsTimer.current)
    }
    
    // Set new timer to hide controls after 2 seconds
    hideControlsTimer.current = setTimeout(() => {
      setShowControls(false)
    }, 2000)
  }, [])

  // Preload images for better performance
  useEffect(() => {
    // Only run on client side
    if (typeof window === 'undefined') return
    
    // Preload current, next, and previous slide images
    const imagesToPreload = []
    
    // Current slide
    if (slidesData[currentSlide]?.image) {
      imagesToPreload.push(slidesData[currentSlide].image)
    }
    
    // Next slide
    if (currentSlide < slidesData.length - 1 && slidesData[currentSlide + 1]?.image) {
      imagesToPreload.push(slidesData[currentSlide + 1].image)
    }
    
    // Previous slide
    if (currentSlide > 0 && slidesData[currentSlide - 1]?.image) {
      imagesToPreload.push(slidesData[currentSlide - 1].image)
    }
    
    // Next 2 slides for smoother experience
    if (currentSlide < slidesData.length - 2 && slidesData[currentSlide + 2]?.image) {
      imagesToPreload.push(slidesData[currentSlide + 2].image)
    }
    
    // Preload images
    imagesToPreload.forEach(src => {
      if (!preloadedImages.has(src)) {
        const img = window.Image ? new window.Image() : document.createElement('img')
        img.src = src
        setPreloadedImages(prev => new Set([...prev, src]))
      }
    })
  }, [currentSlide, preloadedImages, slidesData])

  // Preload all images on mount for better caching
  useEffect(() => {
    // Only run on client side
    if (typeof window === 'undefined') return
    
    const preloadAllImages = () => {
      slidesData.forEach((slide, index) => {
        if (slide.image) {
          // Stagger preloading to avoid blocking
          setTimeout(() => {
            const img = window.Image ? new window.Image() : document.createElement('img')
            img.src = slide.image
          }, index * 100)
        }
      })
    }
    
    // Start preloading after initial render
    const timer = setTimeout(preloadAllImages, 1000)
    
    return () => clearTimeout(timer)
  }, [slidesData])

  // Handle image loading for current slide
  const handleImageLoad = useCallback((slideIndex) => {
    setLoadedImages(prev => ({ ...prev, [slideIndex]: true }))
  }, [])

  // Reset image loaded state when slide changes
  useEffect(() => {
    handleUserActivity() // Show controls when slide changes
  }, [currentSlide, handleUserActivity])

  // Touch/swipe handlers
  const handleTouchStart = useCallback((e) => {
    touchStartX.current = e.touches[0].clientX
    touchEndX.current = e.touches[0].clientX // Reset end position
    isSwiping.current = false
    handleUserActivity() // Show controls on touch
  }, [handleUserActivity])

  const handleTouchMove = useCallback((e) => {
    touchEndX.current = e.touches[0].clientX
    isSwiping.current = true // Mark that we're actually swiping
    handleUserActivity() // Show controls on move
  }, [handleUserActivity])

  const handleTouchEnd = useCallback(() => {
    // Only process if there was actual movement
    if (!isSwiping.current) return
    
    const swipeThreshold = 75 // Increased threshold for less sensitivity
    const diff = touchStartX.current - touchEndX.current

    if (Math.abs(diff) > swipeThreshold) {
      if (diff > 0) {
        // Swiped left - go to next slide
        nextSlide()
      } else {
        // Swiped right - go to previous slide
        prevSlide()
      }
    }
    
    // Reset swiping flag
    isSwiping.current = false
  }, [nextSlide, prevSlide])

  // Add mouse move listener for desktop
  useEffect(() => {
    const handleMouseMove = () => {
      handleUserActivity()
    }

    window.addEventListener('mousemove', handleMouseMove)
    
    // Initial timer to hide controls
    handleUserActivity()
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      if (hideControlsTimer.current) {
        clearTimeout(hideControlsTimer.current)
      }
    }
  }, [handleUserActivity])

  // Keyboard navigation
  useEffect(() => {
    const handleKeyPress = (event) => {
      if (event.key === 'ArrowRight' || event.key === ' ') {
        event.preventDefault()
        handleUserActivity() // Show controls on keyboard use
        nextSlide()
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault()
        handleUserActivity() // Show controls on keyboard use
        prevSlide()
      }
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [nextSlide, prevSlide, handleUserActivity])

  // Add touch event listeners
  useEffect(() => {
    const container = containerRef.current
    if (container) {
      container.addEventListener('touchstart', handleTouchStart, { passive: true })
      container.addEventListener('touchmove', handleTouchMove, { passive: true })
      container.addEventListener('touchend', handleTouchEnd, { passive: true })

      return () => {
        container.removeEventListener('touchstart', handleTouchStart)
        container.removeEventListener('touchmove', handleTouchMove)
        container.removeEventListener('touchend', handleTouchEnd)
      }
    }
  }, [handleTouchStart, handleTouchMove, handleTouchEnd])

  const slide = slidesData[currentSlide]

  return (
    <div className={styles.container} ref={containerRef}>
      <div className={styles.progressBar} style={{ width: `${((currentSlide + 1) / slidesData.length) * 100}%` }} />
      
      <div className={styles.slideContent}>
        {slide.type === 'cover' ? (
          // Cover slide layout
          <div className={`${styles.coverSlide} ${isAnimating ? styles.animateIn : ''}`} key={`cover-${currentSlide}`}>
            {slide.thumbnail && (
              <div className={styles.coverThumbnail}>
                <Image
                  src={slide.thumbnail}
                  alt={slide.thumbnailAlt || slide.title}
                  width={400}
                  height={300}
                  priority
                  className={styles.coverThumbnailImage}
                />
              </div>
            )}
            <h1 className={styles.coverTitle}>{slide.title}</h1>
            <p className={styles.coverSubtitle}>{slide.subtitle}</p>
          </div>
        ) : (
          // Regular slide layout
          <div className={`${styles.slideLayout} ${slide.imageWidth ? styles.hasCustomWidth : ''}`}>
            {/* Left side - Content */}
            <div className={`${styles.contentSection} ${isAnimating ? styles.animateIn : ''}`} key={`content-${currentSlide}`}>
              <div className={styles.slideHeader}>
                <h1 className={styles.title}>{slide.title}</h1>
                <p className={styles.subtitle}>{slide.subtitle}</p>
              </div>
              
              {slide.intro && (
                <div className={styles.slideIntro}>
                  <p>{slide.intro}</p>
                </div>
              )}
              
              <div className={styles.slideBody}>
                {slide.codeBlock ? (
                  <div className={styles.codeBlockWrapper}>
                    <div className={styles.codeBlockHeader}>
                      <div className={styles.codeBlockDots}>
                        <span className={styles.dot} style={{ background: '#FF5F56' }}></span>
                        <span className={styles.dot} style={{ background: '#FFBD2E' }}></span>
                        <span className={styles.dot} style={{ background: '#27CA40' }}></span>
                      </div>
                      <span className={styles.codeBlockFilename}>{slide.codeBlock.filename}</span>
                    </div>
                    <pre className={styles.codeBlock}>
                      <code 
                        dangerouslySetInnerHTML={{ 
                          __html: highlightJSON(slide.codeBlock.code) 
                        }} 
                      />
                    </pre>
                  </div>
                ) : (
                  <AnimatedList 
                    items={slide.content} 
                    isAnimating={isAnimating}
                    slideKey={currentSlide}
                  />
                )}
              </div>
              
              {slide.activity && (
                <div className={styles.slideActivity}>
                  <p>{slide.activity}</p>
                </div>
              )}
              
              {slide.activityQuestion && (
                <div className={styles.activityQuestion}>
                  <p>{slide.activityQuestion}</p>
                </div>
              )}
            </div>

            {/* Right side - Image */}
            {slide.image && (
              <div 
                className={`${styles.imageSection} ${isAnimating ? styles.animateIn : ''} ${slide.imageWidth ? styles.customWidth : ''}`} 
                key={`image-${currentSlide}`}
                style={slide.imageWidth ? { '--image-width': `${slide.imageWidth}%` } : {}}
              >
                <div 
                  className={`${styles.imageWrapper} ${loadedImages[currentSlide] ? styles.imageLoaded : ''}`}
                >
                  <Image
                    src={slide.image}
                    alt={slide.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 40vw"
                    quality={90}
                    placeholder="empty"
                    style={{ 
                      objectFit: 'cover'
                    }}
                    onLoad={() => handleImageLoad(currentSlide)}
                    onLoadingComplete={() => handleImageLoad(currentSlide)}
                    priority={currentSlide <= 1}
                    loading={currentSlide <= 1 ? "eager" : "lazy"}
                  />
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      <div className={`${styles.navigation} ${showControls ? styles.visible : styles.hidden}`}>
        <button 
          onClick={(e) => {
            e.stopPropagation()
            handleUserActivity()
            prevSlide()
          }} 
          disabled={currentSlide === 0}
          className={styles.navButton}
          aria-label="Previous slide"
          onMouseEnter={() => handleUserActivity()}
        >
          ←
        </button>
        <span className={styles.slideNumber}>
          {currentSlide + 1} / {slidesData.length}
        </span>
        <button 
          onClick={(e) => {
            e.stopPropagation()
            handleUserActivity()
            nextSlide()
          }} 
          disabled={currentSlide === slidesData.length - 1}
          className={styles.navButton}
          aria-label="Next slide"
          onMouseEnter={() => handleUserActivity()}
        >
          →
        </button>
      </div>
    </div>
  )
}
