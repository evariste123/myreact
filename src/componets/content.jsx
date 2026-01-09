import React from 'react'
import CoImage from '../assets/image/image.jpeg'
function Content({Title,images}) {
    return (
        <>
            <div style={{bottom:"30px",color:"orange",position:"relative",text:""}}>
                <h1>{Title}</h1>
            </div>
            <div>
                {images.map((images,index)=>(
                    <img key={index} alt="image" srcSet='' src={images}></img>
                ))}
            </div>
            <img src={CoImage} alt="image" srcSet=''/>
        </>
    )
}
export default Content