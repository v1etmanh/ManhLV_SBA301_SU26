import { Card } from 'react-bootstrap';

function MyProfile({ person }) {
  return (
    <Card style={{ width: '100%' }}>
      <Card.Img variant="top" src={person.img} alt={person.name} />
      <Card.Body>
        <Card.Title as="h2">{person.name}</Card.Title>
        <Card.Text as="p">{person.id}</Card.Text>
      </Card.Body>
    </Card>
  );
}

export default MyProfile;
