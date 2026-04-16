import React from "react";
import Navbar from "./Navbar";
import Card from "./card";
import axios from "axios";
import { useState, useEffect } from "react";

const Home = () => {
  const backendUrl = axios.create({
    baseURL: "/api/note",
  });

  const [data, setData] = useState([]);

  useEffect(() => {
    async function fetchdata() {
      const res = await backendUrl.get("/fetch");
      setData(res.data.result);
      console.log(res.data);
    }
    fetchdata();
  }, []);
  return (
    <div className="flex gap-4  flex-wrap">
      {data.map((e) => (
        <Card key={e._id} title={e.title} note={e.note} />
      ))}
    </div>
  );
};

export default Home;
