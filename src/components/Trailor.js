import React from 'react';
import { useParams } from 'react-router-dom';
import ReactStars from 'react-stars'

const Trailor = ({movies}) => {
    const params=useParams();
    const movie=movies.filter((el)=>el.name===params.name)[0];

    return (
        <div>
          <h1>{movie.name}</h1>  
          <img src={movie.posterurl} alt={movie.name} />
          <p>{movie.description}</p>
          <ReactStars
  count={5}
  value={movie.rating}

  size={24}
  color2={'#de1a1dff'} />

        </div>
    );
}

export default Trailor;
