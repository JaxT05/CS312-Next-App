import type { NextPage } from "next";
import React, { useState, useEffect } from "react";

const ComponentFruit: NextPage = () => {
  interface FruitProps {
    fruit: string;
  }
  const FruitComponent = (props: FruitProps) => {
    const [count, setCount] = useState(0);
    useEffect(() => {
      setCount(count + 1);
    }, []);
    return (
      <h1 onClick={() => setCount(count + 1)}>
        Fruit: {props.fruit}. The counter shows {count}.
      </h1>
    );
  };
  return <FruitComponent fruit="strawberry" />;
};

export default ComponentFruit;
