import React from 'react';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import ReactStars from 'react-stars'




const MovieCard = ({el}) => {
    return ( <div >
       <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src={el.posterurl} />
      <Card.Body>
        <Card.Title>{el.name}</Card.Title>
        <Card.Text>
        {el.description}
        </Card.Text>
        <ReactStars
  count={5}
  value={el.rating}

  size={24}
  color2={'#de1a1dff'} />

      </Card.Body>
    </Card></div>
    );
}

export default MovieCard;
