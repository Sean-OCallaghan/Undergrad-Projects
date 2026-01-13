import React, { useState, useEffect } from "react";
import "./stylesSentItems.css";
import ReactTooltip from 'react-tooltip';
import Badge from '@mui/material/Badge';
import {CheckCompatibility} from "../../CableCompatibilty/CableCompatibility"
  export default function CableInfo(props){
	const [badge, setBadge] = useState(true);

	var cable = props.cable;
	var key = props.keyVal;
    // console.log(key)
const Check = async () =>{
	 setBadge(await CheckCompatibility(cable,key))
}
    useEffect(() => {
		Check();
	}, []);

	if(cable.Status == "REJECTED"){
	return (
		<div> 
		{key == "CableType" ?
	   <div className={"grid-container"}>  
<div class="grid-item">
<ReactTooltip />
<Badge data-tip={"CableType is not compatible with OriginConnType"} data-tip-disable={false} variant="dot"anchorOrigin={{vertical: 'top',horizontal: 'left',}}  color="warning" invisible={badge}>{key}:</Badge></div>
<div class="grid-item">
 <input
name="text"
type="text"
className="input"

style={!badge ? {borderColor:"red"} : null}
defaultValue={cable[key]}
onChange={(e) =>
	props.handleSubmitUpdate(e,cable,key)
}
/>
</div>
</div>
:<div className={"grid-container"}>  
<div class="grid-item">{key}:</div>
<div class="grid-item">
<input
name="text"
type="text"
className="input"
defaultValue={cable[key]}
onChange={(e) =>
props.handleSubmitUpdate(e,cable,key)
}
/>
</div>
</div>}
</div>
	)
	}else{
		return(
			<div className={"grid-container"}>
			<div class="grid-item">{key}:</div>
			<div class="grid-item">
			 <p>{cable[key]}</p>
		</div>
		</div>
		)
	}
  }