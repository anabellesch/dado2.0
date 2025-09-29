import React from "react";

export default function Die({ num }) {
  const dados = ["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"];
  return <span className="die">{dados[num]}</span>;
}