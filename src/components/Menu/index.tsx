import { Link } from 'react-router-dom';

import './style.css';

export default function Menu() {
    return (
      <nav className="menu">
        <ul>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/about" state={"This is a state!"}>
              About
            </Link>
          </li>
          <li>
            <Link to="/post/10">Post 10</Link>
          </li>
          <li>
            <Link to="/post">Post</Link>
          </li>
        </ul>
      </nav>
    );
}