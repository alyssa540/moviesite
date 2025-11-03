import React from 'react';
import MovieCard from './MovieCard';

const MovieList = ({movies,text ,rate}) => {
    return (
        <div className='content'>
       
        {movies.filter((el)=>el.name.toLowerCase().includes(text.toLowerCase()) && el.rating>=rate).map((el)=><MovieCard el={el}/>)}
      
        </div>
    );
}

export default MovieList;
