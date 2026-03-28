import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Container, Card, Row, Col } from 'react-bootstrap';
import Nom from './components/nom';
import Prix from './components/Prix';
import Description from './components/Description';
import Image from './components/Image';

// variable
const Prenom = 'Sadio'
function App() {
  return (
    <Container className='my-5'>
      <Row className="justify-content-center">
        <Col md={6} lg={5}>
        <Card className='shadow-lg border-0 rounded-4 overflow-hidden'>
          <Image />
          <Card.Body>
            <Nom />
            <Prix />
            <Description />
          </Card.Body>
        </Card>
        <div className='text-center mt-4 p-3 bg-light rounded'>
          <h5>
            {Prenom ? (
              <> Bienvenue, {Prenom} ! 👋</>
            ) : (
              <>salut, ca va! 👋</>
            )}
          </h5>
        </div>
        </Col>
      </Row>
    </Container>
 
  );
}

export default App;
