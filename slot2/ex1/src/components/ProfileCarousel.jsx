import { Carousel, Row, Col } from 'react-bootstrap';
import MyProfile from './MyProfile';

const arrowStyle = {
  filter: 'invert(1)',
};

function ProfileCarousel({ profiles }) {
  // Chia mảng thành từng nhóm 3 người
  const chunks = [];
  for (let i = 0; i < profiles.length; i += 3) {
    chunks.push(profiles.slice(i, i + 3));
  }

  return (
    <Carousel
      interval={null}
      indicators={true}
      prevIcon={<span aria-hidden="true" className="carousel-control-prev-icon" style={arrowStyle} />}
      nextIcon={<span aria-hidden="true" className="carousel-control-next-icon" style={arrowStyle} />}
    >
      {chunks.map((group, index) => (
        <Carousel.Item key={index}>
          <Row xs={1} sm={3} className="g-4 px-5 pb-5">
            {group.map((person) => (
              <Col key={person.id}>
                <MyProfile person={person} />
              </Col>
            ))}
          </Row>
        </Carousel.Item>
      ))}
    </Carousel>
  );
}

export default ProfileCarousel;
