import React from 'react';
import ReactDOM from 'react-dom/client'; 
function Football() { 
    const shoot = (a, b) => { 
        alert(b.type);
           }
return( 
   <button on Click={(event)=>shoot("Goal!",event)}> Take the shot!</button>
    );
}
const root=ReactDOM.createRoot(document.getElementById('root'));
root.render(<Football />);
export default Football;
  
  

//function Football() { 
    //const shoot = (a) =>{ 
   //     alert(a); } 
  //      return( <button on Click={()=>shoot("Goal!")}>Take the shot!</button> 
   //     ); 
   // } 
  //  const root=ReactDOM.createRoot(document.getElementById('root')); 
  //  root.render(<Football />); 
//export default Football;




//function Football() {
   // const shoot = () =>{ 
   //     alert("Great Shot!");   
 //} 
//return( 
  //  <button on Click={shoot}>Take the shot!</button> 
//); 
//} 
//const root=ReactDOM.createRoot(document.getElementById('root')); 
//root.render(<Football />);
//export default Football;


//import Classprops from "./Classprops";
//import Functionprops from "./Functionprops";
//class App extends React.Component{ 
 //render() {
 // return(
 //  <div>
 //   <Classprops name="Learner1" place="B">
 //    <p>ChildComponent</p>
 //    </Classprops>
 //   <Classprops name="Learner2" place="Banglore">
 //    <button>Click</button>
 //   </Classprops>
 //   <Classprops name="Learner3" place="Mysore"/>
 //   <Functionprops name="Learner4" place="Madikeri" />
 //  </div>
 // );
 //}
//}
//export default App;
