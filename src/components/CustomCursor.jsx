import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const CustomCursor = () => {
    const cursorRef = useRef();
    const followerRef = useRef();

    useEffect(() => {
        const onMouseMove = (e) => {
            gsap.to(cursorRef.current, {
                x: e.clientX,
                y: e.clientY,
                duration: 0.1,
                ease: "power2.out"
            });
            gsap.to(followerRef.current, {
                x: e.clientX,
                y: e.clientY,
                duration: 0.4,
                ease: "power3.out"
            });
        };

        const onMouseDown = () => {
            gsap.to([cursorRef.current, followerRef.current], { scale: 0.8, duration: 0.2 });
        };

        const onMouseUp = () => {
            gsap.to([cursorRef.current, followerRef.current], { scale: 1, duration: 0.2 });
        };

        // Add hover effects for interactive elements
        const handleHover = (link) => {
            link.addEventListener('mouseenter', () => {
                gsap.to(followerRef.current, { 
                    scale: 3, 
                    backgroundColor: "rgba(0, 106, 255, 0.1)",
                    borderWidth: "1px",
                    duration: 0.3 
                });
            });
            link.addEventListener('mouseleave', () => {
                gsap.to(followerRef.current, { 
                    scale: 1, 
                    backgroundColor: "transparent",
                    borderWidth: "2px",
                    duration: 0.3 
                });
            });
        };

        const links = document.querySelectorAll('a, button, .clickable');
        links.forEach(handleHover);

        window.addEventListener('mousemove', onMouseMove);
        window.addEventListener('mousedown', onMouseDown);
        window.addEventListener('mouseup', onMouseUp);

        return () => {
            window.removeEventListener('mousemove', onMouseMove);
            window.removeEventListener('mousedown', onMouseDown);
            window.removeEventListener('mouseup', onMouseUp);
        };
    }, []);

    return (
        <>
            <div ref={cursorRef} className="cursor-dot"></div>
            <div ref={followerRef} className="cursor-follower"></div>
            
            <style jsx="true">{`
                .cursor-dot {
                    width: 6px;
                    height: 6px;
                    background-color: #FFF;
                    border-radius: 50%;
                    position: fixed;
                    top: -3px;
                    left: -3px;
                    pointer-events: none;
                    z-index: 10000;
                }
                .cursor-follower {
                    width: 40px;
                    height: 40px;
                    border: 2px solid rgba(255, 255, 255, 0.2);
                    border-radius: 50%;
                    position: fixed;
                    top: -20px;
                    left: -20px;
                    pointer-events: none;
                    z-index: 9999;
                    transition: transform 0.1s ease-out;
                }
            `}</style>
        </>
    );
};

export default CustomCursor;
