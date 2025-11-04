import logo from './logo.svg';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import { useState } from 'react';
import MovieList from './components/MovieList';
import Navbarr from './components/Navbarr';
import About from './components/About';
import Contact from './components/Contact';
import Trailor from './components/Trailor';
import { Route, Routes } from 'react-router-dom';

function App() {
  const [movies, setmovies] = useState([
    
  {
    name: "Barbie",
    posterurl:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQoLbIkpKOKMa0kaDzrX36DyubP-1-rG4VE9g&s",
        description: 
        "Barbie and Ken leave the perfect world of Barbie Land to explore the real world, discovering what it truly means to be human.",
    rating: 5,
  },

 
  {
    name: "Barbie as Rapunzel",
    posterurl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQs7L6RtR5-7wE4radiMOk5Q3VRTI-61DXK4A&s",
    description:
      "With her magic paintbrush, Rapunzel discovers the truth about her past and uses creativity to free herself from Gothel’s tower.",
    rating: 5,
  },
  {
    name: "Barbie: Mermaidia",
    posterurl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXR2ntmWD3DkJb77jfiAJQckDpAydw5IhfEQ&s",
    description:
      "Elina must journey underwater to save her friend Nalu, the merman prince, and protect Fairytopia once again.",
    rating: 4,
  },
  {
    name: "Barbie and the Diamond Castle",
    posterurl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQDQNyGmWE35jlq1MWcTY4A0eUhFLBuMsfQdg&s",
    description:
      "Two best friends set out on a musical adventure to find the legendary Diamond Castle and restore harmony through friendship.",
    rating: 5,
  },
  {
    name: "Barbie in the 12 Dancing Princesses",
    posterurl:
      "https://upload.wikimedia.org/wikipedia/en/d/df/BarbieDancingPrincesses.jpg",
    description:
      "Princess Genevieve and her eleven sisters discover a secret world of dance and must save the kingdom from their evil cousin.",
    rating: 4,
  },
  {
    name: "Barbie: Princess Charm School",
    posterurl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDjqu9WF4UHzPjpjUDlNSf17wUPV3O1GnuzA&s",
    description:
      "Blair, a humble girl, wins a scholarship to Princess Charm School and discovers she might be the kingdom’s lost princess.",
    rating: 5,
  },
  {
    name: "Barbie: A Fashion Fairytale",
    posterurl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRWORcgCveuLA3afR4pGtu8725IjsWsrzvuUA&s",
    description:
      "Barbie heads to Paris to save her aunt’s fashion house with the help of magical fashion fairies and her creativity.",
    rating: 4,
  },
  {
    name: "Barbie: A Fairy Secret",
    posterurl:
      "https://www.casitasitges.com/wp-content/uploads/2023/04/barbie-a-fairy-secret-260xbo-1.jpg",
    description:
      "When Ken is kidnapped by fairies, Barbie discovers a secret world of magic and learns the true meaning of friendship.",
    rating: 4,
  },
  {
    name: "Barbie: Princess Adventure",
    posterurl:
      "https://i.pinimg.com/736x/e8/65/d4/e865d4aa2e995efd4b24ed64734d66de.jpg",
    description:
      "Barbie travels to a royal kingdom where she meets a princess who looks just like her, and they trade lives for an unforgettable adventure.",
    rating: 5,
  },


  ]);
  
   const [text, settext] = useState("");
   const [rate, setrate] = useState("");
  return (
    <div className="App">
      <Navbarr movies={movies} setmovies={setmovies} settext={settext} setrate={setrate}/>
     
      <Routes>
        <Route path="/" element={  <MovieList movies={movies } text={text} rate={rate}  /> } />
        <Route path="/about" element={ <About/> } />
        <Route path="/contact" element={ <Contact/> } />
        <Route path="/trailor/:name" element={ <Trailor movies={movies}/> } />

      </Routes>
      
     </div>


  )};
  
 


export default App;
