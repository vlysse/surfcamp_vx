import "./globals.css";
import React, {Fragment} from "react";


async function loader<T>(): Promise<any>{
  const response= await fetch("http://localhost:1337/api/home-page");
  if(!response.ok) {
    throw new Error(response.statusText);
  }
  return await response.json();
}

export default async function HomeRoute(){
  const request: any = await loader();
  const data: any = request.data;
  
  return(<Fragment>
    <h1 className="text-8xl">{data.title}</h1>
    <p>{data.description}</p>
  </Fragment>)
}
