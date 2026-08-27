
import React, { Component } from 'react'; 
class Classprops extends React.Component { 
render() {
return(
<div>
<h1>Hello{this.props.name}from{this.props.place}Welcometoreactprops</h1>
<p>{this.props.children}</p>
</div>
);
}
}
export default Classprops;

