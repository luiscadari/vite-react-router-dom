import { useLocation } from "react-router-dom";
import "./style.css";

export default function About() {
  const location = useLocation();
  const { state } = location;
  return (
    <>
      <h1>About Page</h1>
      <p>{state.toString()}</p>
    </>
  );
}
