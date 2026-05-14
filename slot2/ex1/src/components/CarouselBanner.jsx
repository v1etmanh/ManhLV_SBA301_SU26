import { Carousel } from 'react-bootstrap';

function CarouselBanner({ listBanner }) {
  return (
    <Carousel interval={3000}>
      {listBanner.map((item) => (
        <Carousel.Item key={item.id}>
          <img
            className="d-block w-100"
            src={item.img}
            alt={item.title}
            style={{ height: '400px', objectFit: 'cover' }}
          />
          <Carousel.Caption>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </Carousel.Caption>
        </Carousel.Item>
      ))}
    </Carousel>
  );
}

export default CarouselBanner;
