import React, { CSSProperties, useState, useEffect } from "react";

import Papa from "papaparse";
import captartest from "../../testData/captar.json";

import "./styles.css";

export default function UploadButton(props) {
  const [cables, setCables] = useState(captartest); //REPLACE CAPTAR TEST WITH THE CORRECT JSON
  const hiddenFileInput = React.useRef(null);

  const handleClick = (event) => {
    hiddenFileInput.current.click();
  };

  return (
    <div>
      <button className="UploadCaptar" onClick={handleClick}>
        <p className="CreateNew">Create New</p>
      </button>
      <input
        style={{ display: "none" }}
        type="file"
        ref={hiddenFileInput}
        onChange={(e) => {
          const files = e.target.files;
          if (files) {
            Papa.parse(files[0], {
              header: true,
              complete: function (results) {
                console.log("Finished:", results.data);
                const arr = results.data.filter((x) => x.CableNumber != "");
                console.log(arr);
                setCables(arr);
              },
            });
          }
        }}
      />
    </div>
  );
}
