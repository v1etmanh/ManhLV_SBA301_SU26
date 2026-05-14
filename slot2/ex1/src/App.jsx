import 'bootstrap/dist/css/bootstrap.min.css';
import { Container, Row, Col } from 'react-bootstrap';
import MyProfile from './components/MyProfile';

const profiles = [
  { id: 'SE001', name: 'Nguyen Van A', img: '/images/student1.png' },
  { id: 'SE002', name: 'Tran Thi B',   img: '/images/student2.png' },
  { id: 'SE003', name: 'Le Van C',     img: '/images/student3.png' },
  { id: 'SE004', name: 'Pham Thi D',   img: '/images/student4.png' },
  { id: 'SE005', name: 'Hoang Van E',  img: '/images/student5.png' },
  { id: 'SE006', name: 'Nguyen Thi F', img: '/images/student6.png' },
  { id: 'SE007', name: 'Do Van G',     img: '/images/student7.png' },
  { id: 'SE008', name: 'Bui Thi H',   img: '/images/student8.png' },
  { id: 'SE009', name: 'Vo Van I',     img: '/images/student9.png' },
  { id: 'SE010', name: 'Dang Thi K',  img: '/images/student10.png' },
];

function App() {
  return (
    <Container className="my-4">
      <h1 className="mb-4 text-center">List of Profiles</h1>
      <Row xs={1} sm={2} md={3} className="g-4">
        {profiles.map((person) => (
          <Col key={person.id}>
            <MyProfile person={person} />
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default App;
