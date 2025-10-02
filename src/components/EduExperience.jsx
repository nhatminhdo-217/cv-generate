import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import { DatePicker } from "@mui/x-date-pickers";
import { useState } from "react";

export default function EduExperience({ eduExperience, setEduExperience }) {
  const [edit, setEdit] = useState(true);

  function changeEditState() {
    setEdit(!edit);
  }

  function handleChange(index, e) {
    const { name, value } = e.target;

    const updated = [...eduExperience];
    updated[index][name] = value;

    setEduExperience(updated);
  }

  function handleAdd() {
    setEduExperience([
      ...eduExperience,
      { school: "", title: "", from: null, graduted: null },
    ]);
  }

  function handleRemove(index) {
    const updated = [...eduExperience];
    updated.splice(index, 1);
    setEduExperience(updated);
  }

  return (
    <div className="cv-card">
      <h2
        style={{
          textAlign: "center",
        }}
      >
        Educate Experience
      </h2>
      {eduExperience.map((edu, index) => (
        <div key={index} className="eduExperience">
          <div>
            <TextField
              label="School"
              variant="outlined"
              name="school"
              disabled={!edit}
              value={edu.school}
              onChange={(e) => handleChange(index, e)}
            />
          </div>
          <div>
            <TextField
              label="Title"
              variant="outlined"
              name="title"
              disabled={!edit}
              value={edu.title}
              onChange={(e) => handleChange(index, e)}
            />
          </div>
          <div>
            <DatePicker
              label="From"
              value={edu.from}
              disabled={!edit}
              onChange={(newValue) => {
                const updated = [...eduExperience];
                updated[index].from = newValue;
                setEduExperience(updated);
              }}
            />
          </div>
          <div>
            <DatePicker
              label="Graduted"
              value={edu.graduted}
              disabled={!edit}
              onChange={(newValue) => {
                const updated = [...eduExperience];
                updated[index].graduted = newValue;
                setEduExperience(updated);
              }}
            />
          </div>
          <Button
            color="error"
            disabled={!edit}
            onClick={() => handleRemove(index)}
          >
            Remove
          </Button>
        </div>
      ))}

      <div className="status">
        {eduExperience.length > 0 && (
          <Button
            variant="contained"
            className="statusBtn"
            onClick={changeEditState}
          >
            {edit ? "Save" : "Edit"}
          </Button>
        )}
      </div>
      <Button onClick={handleAdd} disabled={!edit}>Add</Button>
    </div>
  );
}
