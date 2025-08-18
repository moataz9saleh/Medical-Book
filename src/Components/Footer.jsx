
// import './Style.css'
// import { Link } from 'react-router-dom';
// export default function Footer() {
//     return (
//     <footer>
//         <div className="container">
//             <div>
//                 <h2>BirdHealth</h2>
//                 <p>Comprehensive resources for bird health and disease management.</p>
//             </div>
//             <div>
//                 <h3>Quick Links</h3>
//                 <ul>
//                     <Link to="/chapters"><li>Home</li></Link>
                    
                    
//                 </ul>
//             </div>
//         </div>
//         <p className="copyright">
//             © 2023 BirdHealth. All rights reserved.
//         </p>
//     </footer>
// );
// }
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-[#045b42] text-white p-8 mt-16">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h2 className="text-lg font-bold mb-4">BirdHealth</h2>
          <p>Comprehensive resources for bird health and disease management.</p>
        </div>
        <div>
          <h3 className="text-lg font-bold mb-4">Quick Links</h3>
          <ul className="list-none p-0">
            <Link to="/chapters">
              <li className="mb-2 text-white hover:text-gray-300 cursor-pointer">Home</li>
            </Link>
          </ul>
        </div>
      </div>
      <p className="text-center mt-8 text-gray-300 text-sm">
        © 2023 BirdHealth. All rights reserved.
      </p>
    </footer>
  );
}
