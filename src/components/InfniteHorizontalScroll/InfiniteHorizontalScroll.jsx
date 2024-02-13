import React, { useState, useEffect, useRef } from 'react';
// Simulated API call
const fetchItems = () =>
  new Promise((resolve) => {
    setTimeout(() => {
      const newItems = Array.from({ length: 10 }, (_, i) => `Item ${i + 1}`);
      resolve(newItems);
    }, 1000);
  });

const InfiniteHorizontalScroll = ({ children, w, delay = 0 }) => {
  const containerRef = useRef(null);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  // Simulated data fetch function
  const fetchData = async () => {
    setLoading(true);
    // Simulated API call
    const newItems = await fetchItems();
    setItems((prevItems) => [...prevItems, ...newItems]);
    setLoading(false);
  };

  const handleScroll = () => {
    console.log('scroll');
    const container = containerRef.current;
    if (
      container.scrollWidth - container.clientWidth - container.scrollLeft <
        100 &&
      !loading
    ) {
      fetchData();
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    let intervalId;
    if (!isHovered) {
      intervalId = setInterval(() => {
        const container = containerRef.current;
        if (container) {
          container.scrollLeft += 1; // Adjust the scroll speed here
        }
      }, 0); // Adjust the interval time here
    }

    return () => clearInterval(intervalId);
  }, [isHovered]);

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  return (
    <div
      className="hide-scrollbar"
      ref={containerRef}
      style={{
        width: w || '90%',
        margin: 'auto',
        overflowX: 'auto',
        whiteSpace: 'nowrap',
      }}
      onScroll={handleScroll}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {items.map((item) => (
        <div key={item} className="inline-block gap-[5px] items-center">
          {children}
        </div>
      ))}
    </div>
  );
};

export default InfiniteHorizontalScroll;
