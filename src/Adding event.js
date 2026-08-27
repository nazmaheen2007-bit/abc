import React from 'react'; 
Import ReactDOM from 'react-dom/client'; 

function Football() {
    const shoot = () =>{ 
        alert("Great Shot!");   
 } 
return( 
    <buttononClick={shoot}>Taketheshot!</button> 
); 
} 
constroot=ReactDOM.createRoot(document.getElementById('root')); 
root.render(<Football />)