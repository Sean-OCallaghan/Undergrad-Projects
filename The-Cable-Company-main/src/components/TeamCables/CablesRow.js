import React from "react";
import { Link } from "react-router-dom";
import {orderApprover} from "../../testData/order"
function CablesRow(props) {
  return props.cables.map(cable => (
    <tr key={cable.id}>
      <td>
        <input
          type="checkbox"
          checked={cable.select}
          onChange={e => {
            let value = e.target.checked;
            props.setCables(
              props.cables.map(sd => {
                if (sd.CableNumber === cable.CableNumber) {
                  sd.select = value;
                }
                return sd;
              })
            );
          }}
        />
      </td>
      {orderApprover.map((key,index) => {
 										if(key == "CableNumber"){
 											return(
 												<td  className="relative-parent" >
 											<span className="size-calibration"></span>
 											<button className="openModal" onClick={(e) => props.openModalView(cable)}>{cable[key]}</button>
 										</td>
 											)
 										}
 										return( 
 										<td  className="relative-parent" >
 											<span className="size-calibration"></span>
 											<p>{cable[key]}</p>
 										</td>
 										)
 							})}
      
      
    </tr>
  ));
}

export default CablesRow;