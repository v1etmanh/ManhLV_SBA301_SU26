import 'bootstrap/dist/css/bootstrap.min.css';
import { Container, Row, Col } from 'react-bootstrap';
import SlideShow from './components/SlideShow';
import MyProfile from './components/MyProfile';
import { hoas, profiles } from './data/mockdata';

function App() {
  return (
    <>
    <h1>hoa ơi hoa</h1>
      {/* Slide dùng data slides */}
      <SlideShow slides={hoas} />

      {/* List profiles dùng data profiles */}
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
