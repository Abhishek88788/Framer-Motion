import React from "react";
import "./Card.css"
import {motion, scale} from "framer-motion"

function Card({ title, image, description, reference}) {
  return (
    <motion.div drag dragConstraints={reference} whileDrag={{scale:1.2, boxShadow: "0px 10px 20px rgba(0,0,0,0.2)" }} dragElastic={1}  id="card">
      <img draggable={false} src={image} alt={title} id="image"/>

      <div id="content">
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
    </motion.div>
  );
}

// const styles = {
//   card: {
//     width: "300px",
//     borderRadius: "10px",
//     overflow: "hidden",
//     boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
//     fontFamily: "Arial",
//   },
//   image: {
//     width: "100%",
//     height: "200px",
//     objectFit: "cover",
//   },
//   content: {
//     padding: "15px",
//   },
// };

export default Card;