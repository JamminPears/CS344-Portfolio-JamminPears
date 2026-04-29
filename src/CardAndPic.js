import TitleCard from "./TitleCard";
import StudentPicture from "./StudentPicture";

import "./styles.css";

export default function TopOfWebsite() {
  return (
    <div id="about" className="card-and-pic">
      <TitleCard />
      <StudentPicture />
    </div>
  );
}