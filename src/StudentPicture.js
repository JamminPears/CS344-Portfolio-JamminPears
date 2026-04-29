import profilePic from './Assets/ProfilePicture.jpg';

export default function StudentPicture() {
  return (
    <div className="student-picture">
      <img className="profile-pic" src={profilePic} alt="Profile" height={250} width={212}/>
    </div>
  );
}