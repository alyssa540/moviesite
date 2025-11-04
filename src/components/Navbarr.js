import React from 'react';
import ReactStars from 'react-stars';
import AddMovie from './AddMovies';       
import { Link } from 'react-router-dom';


const Navbarr = ({setmovies,movies,settext,setrate}) => {
    return (
        <div>
              <nav className="navbar">
      <div className="navbar-logo">
        
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="32"
          height="32"
          viewBox="0 0 24 24"
          fill="url(#grad1)"
        >
          <defs>
            <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" style={{ stopColor: "#ff69b4", stopOpacity: 1 }} />
              <stop offset="100%" style={{ stopColor: "#ff1493", stopOpacity: 1 }} />
            </linearGradient>
          </defs>
          <path d="M12 .587l3.668 7.431 8.2 1.192-5.934 5.782 1.4 8.17L12 18.896l-7.334 3.866 1.4-8.17-5.934-5.782 8.2-1.192z" />
        </svg>
        <span>Barbie Movies</span>
      </div>
       
        
      <div className='stars'> 
         <ReactStars
         count={5}
         value={5}
        size={'60'}
        edit={true}
        onChange={(newRating)=>setrate(newRating)}
        


          color2={'#fa01abff'} />
          </div>
          <div className="nav-search">
        <input
          type="text"
          placeholder="Search movie"
          onChange={(e)=>settext(e.target.value)}
          
          /></div>

      <ul className="navbar-links">
        <li><a href="#home"> <Link to='/'>Home</Link></a></li>
        <li><a href="#movies"><Link to ='/'>Movies</Link></a></li>
        <li><a href="#contact"><Link to = 'contact'>contact</Link></a></li>
        <li><a href="#about"> <Link to ='about'>About</Link></a></li>
      </ul>
       <AddMovie movies={movies} setmovies={setmovies}/>
    </nav>
        </div>
    );
}

export default Navbarr;
