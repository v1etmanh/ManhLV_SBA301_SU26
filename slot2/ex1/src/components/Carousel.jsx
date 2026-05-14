import { Carousel as BootstrapCarousel, Row, Col } from 'react-bootstrap';
import { useState, useEffect } from 'react';

function Carousel({ listBanner }) {
  const [itemsPerSlide, setItemsPerSlide] = useState(1);

  useEffect(() => {
    const updateItems = () => {
      setItemsPerSlide(window.innerWidth >= 768 ? 3 : 1);
    };
    updateItems();
    window.addEventListener('resize', updateItems);
    return () => window.removeEventListener('resize', updateItems);
  }, []);

  const chunks = [];
  for (let i = 0; i < listBanner.length; i += itemsPerSlide) {
    chunks.push(listBanner.slice(i, i + itemsPerSlide));
  }

  return (
    <BootstrapCarousel interval={3000}>
      {chunks.map((group, index) => (
        <BootstrapCarousel.Item key={index}>
          <Row className="g-0">
            {group.map((item) => (
              <Col key={item.id} xs={12} md={4}>
                <img
                  className="d-block w-100"
                  src={item.img}
                  alt={item.title}
                  style={{ height: '400px', objectFit: 'cover' }}
                />
                <BootstrapCarousel.Caption>
                  <h5>{item.title}</h5>
                  <p>{item.description}</p>
                </BootstrapCarousel.Caption>
              </Col>
            ))}
          </Row>
        </BootstrapCarousel.Item>
      ))}
    </BootstrapCarousel>
  );
}

export default Carousel;
