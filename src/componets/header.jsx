import React from 'react'
function Header({items}){
    return(
        <>
        <nav className='bar'>
            <div className='car'> 
                {items.map((items,idex) =>
                (
<a key={idex}>{items}</a>
                )
                )}
            </div>
            </nav>
        </>
    )
}
export default Header