import { useNavigate } from "react-router-dom";
import "./style.css";
import React from "react";

export default function Redirect() {
  const [time, setTime] = React.useState(3);
  const timeout = React.useRef(0);
  const navigate = useNavigate();

  React.useEffect(() => {
    clearTimeout(timeout.current);
    timeout.current = setTimeout(()=>{
      setTime((t)=>t-1)
    });
    if(time <= 0){
      navigate('/');
    }
  }, [time, navigate]);
  return (
    <div className="">
      <h1>Redirecting in {time} seconds...</h1>
    </div>
  )
}
