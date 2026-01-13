import React from "react";
import { Link } from "react-router-dom";
import {order,tableOrder} from "../../testData/order"

function CablesRow(props) {
  return props.cables.map(d => (
    <tr key={d.id}>
      <td>
        <input
          type="checkbox"
          checked={d.select}
          onChange={e => {
            let value = e.target.checked;
            props.setCables(
              props.cables.map(sd => {
                if (sd.CableNumber === d.CableNumber) {
                  sd.select = value;
                }
                return sd;
              })
            );
          }}
        />
      </td>
      {tableOrder.map((key,index) => {
 										if(key == "CableNumber"){
 											return(
 												<td  className="relative-parent" >
 											<span className="size-calibration"></span>
 											<button className="openModal" onClick={(e) => props.openModalView(d)}>{d[key]}</button>
 										</td>
 											)
 										}
 										return( 
 										<td  className="relative-parent" >
 											<span className="size-calibration"></span>
 											<p>{d[key]}</p>
 										</td>
 										)
 							})}
      
      
    </tr>
  ));
}

export default CablesRow;