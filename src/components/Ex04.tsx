import React from "react";

type ColorBoxProps = {
  color: string;
};

const ColorBox: React.FC<ColorBoxProps> = ({ color }) => {
  const style = {
    width: "200px",
    height: "200px",
    backgroundColor: color,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    color: "white",
    fontWeight: "bold" as const,
    margin: "10px",
  };

  return <div style={style}>Box</div>;
};

export default ColorBox;
