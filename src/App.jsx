import { useRef, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Card from './components/Card'

function App() {
  const ref = useRef(null)
  return (
    <div ref={ref} style={{ display: "flex", gap: "20px", padding: "20px",position:"relative",height:"100vh"}}>
      <Card
        image="https://picsum.photos/300/200"
        title="Beautiful Nature"
        description="This is a sample description of a nature image."
        reference={ref}
      />

      <Card
        image="https://picsum.photos/300/201"
        title="Mountain View"
        description="Another reusable card component example."
        reference={ref}
      />

      <Card
        image="https://picsum.photos/300/202"
        title="Roller Coster"
        description="Another reusable card component example."
        reference={ref}
      />
      <Card
        image="https://picsum.photos/300/203"
        title="Chat Masala"
        description="Another reusable card component example."
        reference={ref}
      />
      
    </div>
  );
}

export default App
