import { useParams, Outlet } from "react-router-dom";

import "./style.css";

export default function Posts() {
  const params = useParams();
  console.log(params);
  const {id} = params;
  console.log(id);
  return (
    <>
    {
    (!id && <h1>Post Page</h1>) 
    ||
    <div className="">
        <h1>Post Page - ID: {id}</h1>
        <Outlet></Outlet>
    </div>
    }
    </>
  );
}
