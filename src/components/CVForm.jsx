import dayjs from "dayjs";

export default function CVForm({ generalInfo, eduExperience, pracExperience }) {
  return (
    <div>
      <div>
        <h2>{generalInfo.name}</h2>
        <p>{generalInfo.email}</p>
        <p>{generalInfo.phone}</p>
        <a href={generalInfo.github}>{generalInfo.github}</a>
        <br />
        <a href={generalInfo.linkedIn}>{generalInfo.linkedIn}</a>
      </div>
      <div>
        <h2>Education</h2>
        {eduExperience.map((edu, index) => (
          <div key={index}>
            <h3>{edu.school}</h3>
            <p>{edu.title}</p>
            <p>{edu.from ? dayjs(edu.from).format("DD-MM-YYYY") : ""}</p>
            <p>
              {edu.graduted ? dayjs(edu.graduted).format("DD-MM-YYYY") : ""}
            </p>
          </div>
        ))}
      </div>
      <div>
        <h2>Work Experience</h2>
        {pracExperience.map((prac, index) => (
          <div key={index}>
            <h3>{prac.company}</h3>
            <p>{prac.position}</p>
            <p>{prac.responsibility}</p>
            <p>
              {prac.from
                ? dayjs(prac.from).format("DD-MM-YYYY")
                : ""}
            </p>
            <p>
              {prac.until
                ? dayjs(prac.until).format("DD-MM-YYYY")
                : ""}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
