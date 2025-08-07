import React, { useContext, useEffect, useState } from "react";
import { UserContext } from "./UserContext";

export default function Results({ element }) {
  const { name } = useContext(UserContext);
  const [artwork, setArtwork] = useState(null);

  useEffect(() => {
    if (!element) return;

    
    fetch(
      `https://collectionapi.metmuseum.org/public/collection/v1/search?hasImages=true&q=${encodeURIComponent(
        element
      )}`
    )
      .then((res) => res.json())
      .then((data) => {
        const objectID = data.objectIDs?.[0];
        if (objectID) {
          
          return fetch(
            `https://collectionapi.metmuseum.org/public/collection/v1/objects/${objectID}`
          );
        }
        throw new Error("No artwork found");
      })
      .then((res) => res.json())
      .then((objectData) => {
        setArtwork(objectData);
      })
      .catch((err) => {
        console.error("Met API error:", err);
        setArtwork(null);
      });
  }, [element]);

  return (
    <div>
      <p>
        <strong>{name}</strong>, your element is: {element}
      </p>
      {artwork ? (
        <div className="artwork">
          <h2>{artwork.title}</h2>
          {artwork.primaryImage ? (
            <img src={artwork.primaryImage} alt={artwork.title} />
          ) : (
            <p>(No image available)</p>
          )}
          <p>
            <em>{artwork.artistDisplayName}</em>
          </p>
          <p>{artwork.objectDate}</p>
        </div>
      ) : (
        <p>Loading artwork…</p>
      )}
    </div>
  );
}
