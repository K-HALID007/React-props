import React from "react";
import Header from "./Header";
import Entry from "./Entry";
import db from "./db";

const App = () => {
  const newEntry = db.map((entry) => {
    return (
      <Entry
        img={entry.img}
        title={entry.title}
        country={entry.country}
        googleMapsLink={entry.googleMapsLink}
        dates={entry.dates}
        text={entry.text}
      />
    );
  });
  return (
    <>
      <Header />
      {newEntry}
    </>
  );
};

export default App;
