import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import { useState } from "react";

function GeneralInfoForm({ generalInfo, setGeneralInfo }) {

  const [edit, setEdit] = useState(true);

  function changeEditState() {
    setEdit(!edit);
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setGeneralInfo({ ...generalInfo, [name]: value });
  }

  return (
    <div className="cv-card">
      <h2 style={{
        textAlign: "center"
      }}>General Info</h2>
      <div className="generalInfo">
        <div>
          <TextField
            label="Name"
            variant="outlined"
            name="name"
            disabled={!edit}
            value={generalInfo.name}
            onChange={handleChange}
          />
        </div>
        <div>
          <TextField
            label="Email"
            variant="outlined"
            name="email"
            disabled={!edit}
            value={generalInfo.email}
            onChange={handleChange}
          />
        </div>
        <div>
          <TextField
            label="Phone"
            variant="outlined"
            name="phone"
            disabled={!edit}
            value={generalInfo.phone}
            onChange={handleChange}
          />
        </div>
        <div>
          <TextField
            label="Github"
            variant="outlined"
            name="github"
            disabled={!edit}
            value={generalInfo.github}
            onChange={handleChange}
          />
        </div>
        <div>
          <TextField
            label="LinkedIn"
            variant="outlined"
            name="linkedIn"
            disabled={!edit}
            value={generalInfo.linkedIn}
            onChange={handleChange}
          />
        </div>
      </div>
      <div className="status">
        <Button variant="contained" className="statusBtn" onClick={changeEditState}>{edit ? "Save" : "Edit"}</Button>
      </div>
    </div>
  );
}

export default GeneralInfoForm;
