import 'bootstrap/dist/css/bootstrap.min.css';
import { Container, Row, Col } from 'react-bootstrap';
import Carousel from './components/Carousel';
import MyProfile from './components/MyProfile';
import { listBanner } from './data/bannerData';
import { profiles } from './data/profileData';

function App() {
  return (
    <>
      {/* Carousel tự động slide ảnh từ listBanner */}
      <Carousel listBanner={listBanner} />

      {/* List profiles */}
      <Container className="my-5">
        <h2 className="mb-4 text-center">All Profiles</h2>
        <Row xs={1} sm={2} md={3} className="g-4">
          {profiles.map((person) => (
            <Col key={person.id}>
              <MyProfile person={person} />
            </Col>
          ))}
        </Row>
      </Container>
    </>
  );
}

export default App;
