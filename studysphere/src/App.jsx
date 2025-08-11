import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';

// import Footer from './components/Footer'; // Assuming you have a Footer component
import Home from './pages/Home';
import Quiz from './pages/Quiz';
import News from './pages/News';
import Profile from './pages/Profile'; // Assuming you have a Profile component
import EditProfile from './pages/EditProfile';


import Gate from './courses/gate/Gate';
import Cse from './courses/gate/Cse'; // Assuming you have a Cse component
import Ece from './courses/gate/Ece'; // Assuming you have an Ece component
import Mec from './courses/gate/Mec'; // Assuming you have a Mec component
import Civil from './courses/gate/Civil'; // Assuming you have a Civil component
import Eee from './courses/gate/Eee';
import Aiml from './courses/gate/Aiml';

import JEE_MAIN from './courses/Jee_main/JEE_MAIN'; // Assuming you have an Eee component
import Physics from './courses/Jee_main/Physics';
import Mathematics from './courses/Jee_main/Mathematics';
import Chemistry from './courses/Jee_main/Chemistry'; // Assuming you have a Chemistry component

import NEET from './courses/NEET/NEET'; // Assuming you have a NEET component
import Biology from './courses/NEET/Biology';
import Phy from './courses/NEET/Phy';
import Chem from './courses/NEET/Chem';

import NDA from './courses/NDA/NDA'; // Assuming you have an NDA component
import Maths from './courses/NDA/Maths';
import GAT from './courses/NDA/GAT'; // Assuming you have a GeneralAbility component

function App() {
  return (
    <Router>
      <Navbar />
      {/* <Footer/> */}
      <div className="page-content" style={{ paddingTop: '80px' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/news" element={<News />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/edit-profile" element={<EditProfile />} />
          
         <Route path="/courses/gate" element={<Gate />} />
         <Route path="/courses/gate/Cse" element={<Cse />} />
          <Route path="/courses/gate/Ece" element={<Ece />} />
          <Route path="/courses/gate/Mec" element={<Mec />} />
          <Route path="/courses/gate/Civil" element={<Civil />} /> 
          <Route path="/courses/gate/Eee" element={<Eee />} /> 
          <Route path="/courses/gate/Aiml" element={<Aiml />} /> {/* Assuming you have an Aiml component */}

          <Route path="/courses/Jee_main/" element={<JEE_MAIN/>}/>
          <Route path='/courses/Jee_main/Physics' element={<Physics/>}/>
          <Route path='/courses/Jee_main/Mathematics' element={<Mathematics/>}/>
          <Route path='/courses/Jee_main/Chemistry' element={<Chemistry/>}/>
        
          <Route path="/courses/NEET" element={<NEET />} />
          <Route path="/courses/NEET/Biology" element={<Biology />} />  
          <Route path="/courses/NEET/Phy" element={<Phy />} />
          <Route path="/courses/NEET/Chem" element={<Chem />} />

          <Route path="/courses/NDA" element={<NDA />} /> {/* Assuming you have an NDA component */}
          <Route path="/courses/NDA/Maths" element={<Maths />} /> {/* Replace with actual component */}
          <Route path="/courses/NDA/GAT" element={<GAT />} /> 
        </Routes>
      </div>
    </Router>
  );
}

export default App;
