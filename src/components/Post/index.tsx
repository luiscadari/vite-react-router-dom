import { useParams } from "react-router-dom";

import "./style.css";

export default function Post() {
  const params = useParams();
  console.log(params);
  const {id} = params;
  console.log(id);
  return (
    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ex nostrum repellat similique veniam vitae aut, dolorum quam optio molestias ullam blanditiis quasi suscipit id error dolores aliquam quis nulla officia.</p>
  );
}
