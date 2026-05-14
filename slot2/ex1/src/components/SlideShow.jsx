import { Carousel, Row, Col } from 'react-bootstrap';

function SlideShow({ slides }) {
  const chunks = [];
  for (let i = 0; i < slides.length; i += 3) {
    chunks.push(slides.slice(i, i + 3));
  }

  return (
    <Carousel interval={1000}>
      {chunks.map((group, index) => (
        <Carousel.Item key={index}>
          <Row xs={1} sm={3} className="g-3 px-5 pb-4">
            {group.map((slide) => (
              <Col key={slide.id}>
                <img
                  src={slide.img}
                  alt={slide.title}
                  className="d-block w-100 rounded"
                  style={{ height: '250px', objectFit: 'cover' }}
                />
                <div className="text-center mt-2">
                  <h6>{slide.title}</h6>
                  <p className="text-muted small">{slide.description}</p>
                </div>
              </Col>
            ))}
          </Row>
        </Carousel.Item>
      ))}
    </Carousel>
  );
}

export default SlideShow;
