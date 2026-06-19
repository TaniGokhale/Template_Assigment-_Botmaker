import React from 'react'

export default function PricePool() {
  return (
    <>
    <div className='UpperSection'>
        <div className='div1'>
            <p>2026 SEASON</p>
            <h1> PRIZE POOL</h1>
        </div>
         <div className='line'>
            <hr color='red' />
        </div>
        <div className='div2'>
            <p>Complete the significant prize funds across both championship categories. Top teams take home major <br />
            rewards with the proizse amounrs mentioned in Russian Rubles RUB. </p>
        </div>
       

        <div className='div3'>
            <p style={{color:"red",
                borderBottom:"2px solid red"
            }}> ROBOT BATTLE 110KG</p>
            <p style={{color :'#9da1a1'}}>MINI ROBOT BATTLE 1.5KG</p>
        </div>
        <div className='div4'>
            <div className='firstBox'>
                <p style={{color:"yellow"}}>1st PLACE</p>
               <h2 style={{color:"yellow"}}>30,00,000</h2> 
               <p style={ {
                fontSize:"10px",
                color:"#727575"
            }} >RUSSIAN RUBBLES</p>
            </div>
            <div className='secondBox'>
                <p>2nd PLACE</p>
                <h2>20,00,000</h2>
                <p  style={ {
                fontSize:"10px",
                color:"#727575"}} >RUSSIAN RUBBLES</p>
            </div>
            <div className='ThirdBox'>
<p style={{color:"orange"}}>1st PLACE</p>
               <h2 style={{color:"orange"}}>10,00,000</h2> 
               <p style={ {
                fontSize:"10px",
                color:"#727575"}} >RUSSIAN RUBBLES</p>            </div>
        </div>

        <div className='div5'>
            <div 
            > TOTAL PRIZE POOL</div>
            <div style={{
                color:"red"
            }}>50,00,000</div>
        </div>

        <div className='div6'>
            <p style={{backgroundColor:"#2e23259a"}}>TROPHIES & MEDALS</p>
            <p style={{backgroundColor:"#2e2325"}}>GLOBAL RECOGNITION</p>
            <p style={{backgroundColor:"#2e2325"}}>INTERNATIONAL OPPORTUNITIES</p>
            <p style={{backgroundColor:"#2e2325"}}>CERTIFICATES</p>

        </div>
    </div>
    </>
  )
}
