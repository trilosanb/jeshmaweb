import React, { useEffect, useRef, useState } from 'react';

/**
 * ScrollReveal component that triggers smooth entry animations on viewport entry.
 * Built with native IntersectionObserver for high performance and React 19 compatibility.
 */
export default function ScrollReveal({ 
  children, 
  direction = 'up', 
  delay = 0, 
  duration = 0.8, 
  distance = '30px',
  className = '' 
}) {
  const [isIntersecting, setIsIntersecting] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsIntersecting(true);
          if (ref.current) {
            observer.unobserve(ref.current);
          }
        }
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px' // Triggers slightly before crossing fully
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);

  const getDirectionStyle = () => {
    if (isIntersecting) {
      return {
        opacity: 1,
        transform: 'translate(0, 0)',
      };
    }

    switch (direction) {
      case 'up':
        return { opacity: 0, transform: `translateY(${distance})` };
      case 'down':
        return { opacity: 0, transform: `translateY(-${distance})` };
      case 'left':
        return { opacity: 0, transform: `translateX(${distance})` };
      case 'right':
        return { opacity: 0, transform: `translateX(-${distance})` };
      case 'fade':
        return { opacity: 0 };
      default:
        return { opacity: 0, transform: `translateY(${distance})` };
    }
  };

  const style = {
    ...getDirectionStyle(),
    transition: `opacity ${duration}s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s, transform ${duration}s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s`,
  };

  return (
    <div ref={ref} style={style} className={className}>
      {children}
    </div>
  );
}
