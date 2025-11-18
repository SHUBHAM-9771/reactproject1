import React from 'react'
import { Link } from 'react-router-dom'
import './Navbar.css'

const Navbar = () => {
  return (
    <div>
        <nav>
            <ul>
                <li><Link to= "/Home">Home</Link></li>
                <li><Link to= "/About">About</Link></li>
                <li><Link to= "/Address">Address</Link></li>
            </ul>
        </nav>
    </div>
  )
}

export default Navbar

// import Container from 'react-bootstrap/Container';
// import Navbar from 'react-bootstrap/Navbar';
// import { Link } from 'react-router-dom'

// function TextLinkExample() {
//   return (
//     <Navbar className="bg-body-tertiary">
//       <Container>
//         {/* <Navbar.Brand href="#home">Navbar with text</Navbar.Brand> */}
//         <Link to= "/Home">Home</Link>
//         <Link to= "/About">About</Link>
//         <Link to= "/Address">Address</Link>
//         <Navbar.Toggle />
//         <Navbar.Collapse className="justify-content-end">
//           <Navbar.Text>
//             Signed in as: <a href="#login">Mark Otto</a>
//           </Navbar.Text>
//         </Navbar.Collapse>
//       </Container>
//     </Navbar>
//   );
// }

// export default TextLinkExample;