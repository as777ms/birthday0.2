import { useEffect } from "react"
import "./Scene1.css"
import Scene2 from "../../components/second_scene/Scene2"

const Scene1 = () => {
  useEffect(() => {
    const container = document.querySelector(".stars_scene1")
    for (let i = 0; i < 400; i++) {
      const s = document.createElement("div")
      s.className = "star"
      s.style.left = Math.random() * 100 + "vw"
      s.style.top = Math.random() * 300 + "vh"
      container.appendChild(s)
    }
  }, [])

  return (
    <div className="scene1_bg">
      <div className="stars_scene1">
        {/* <h1 style={{ color: "white" }}>.</h1>
        <h1 style={{ color: "white" }}>..............</h1> */}
        <div className="moon"></div>
        <div className="starfield"></div>
        <div className="meteor"></div>
        {/* <div className="water"></div>
          <div className="forest"></div>
          <div className="grass"></div> */}
        <Scene2 />
      </div>
    </div>
  )
}

export default Scene1
