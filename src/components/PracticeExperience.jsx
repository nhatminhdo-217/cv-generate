import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import { DatePicker } from "@mui/x-date-pickers";
import { useState } from "react";

export default function PracticeExperience({
  pracExperience,
  setPracExperience,
}) {
  const [edit, setEdit] = useState(true);

  function changeEditState() {
    setEdit(!edit);
  }

  function handleChange(index, e) {
    const { name, value } = e.target;

    const updated = [...pracExperience];
    updated[index][name] = value;
    setPracExperience(updated);
  }

  function handleAdd() {
    setPracExperience([
      ...pracExperience,
      {
        company: "",
        position: "",
        responsibility: "",
        from: null,
        until: null,
      },
    ]);
  }

  function handleRemove(index) {
    const updated = [...pracExperience];
    updated.splice(index, 1);
    setPracExperience(updated);
  }

  return (
    <div className="cv-card">
      <h2
        style={{
          textAlign: "center",
        }}
      >
        Practice Experience
      </h2>
      {pracExperience.map((prac, index) => (
        <div key={index} className="pracExperience">
          <div>
            <TextField
              label="Company"
              variant="outlined"
              name="company"
              disabled={!edit}
              value={prac.company}
              onChange={(e) => handleChange(index, e)}
            />
          </div>
          <div>
            <TextField
              label="Position"
              variant="outlined"
              name="position"
              disabled={!edit}
              value={prac.position}
              onChange={(e) => handleChange(index, e)}
            />
          </div>
          <div>
            <TextField
              label="Responsibility"
              variant="outlined"
              name="responsibility"
              disabled={!edit}
              value={prac.responsibility}
              onChange={(e) => handleChange(index, e)}
            />
          </div>
          <div>
            <DatePicker
              label="From"
              value={pracExperience.from}
              disabled={!edit}
              onChange={(newValue) => {
                const updated = [...pracExperience];
                updated[index].from = newValue;
                setPracExperience(updated);
              }}
            />
          </div>
          <div>
            <DatePicker
              label="Until"
              value={pracExperience.until}
              disabled={!edit}
              onChange={(newValue) => {
                const updated = [...pracExperience];
                updated[index].until = newValue;
                setPracExperience(updated);
              }}
            />
          </div>
          <br />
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
        {pracExperience.length > 0 && (
          <Button
            variant="contained"
            className="statusBtn"
            onClick={changeEditState}
          >
            {edit ? "Save" : "Edit"}
          </Button>
        )}
      </div>
      <Button onClick={handleAdd} disabled={!edit}>
        Add
      </Button>
    </div>
  );
}
