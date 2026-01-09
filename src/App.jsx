import Header from './componets/header'
import Content from './componets/content'
import Footer from './componets/footer'
import imagecont1 from './assets/image/image.jpeg'
import imagecont2 from './assets/image/image.jpeg'
import './App.css'
function App() {
  const Title="welcome to my react"
  const img=[imagecont1,imagecont2]
  const items=["home","contact","about","service","product"]
  return (
         <>
            <Header items={items}/>
            <Content Title={Title} images={img}/>
            <Footer/>
         </>
     )
 }
export default App
