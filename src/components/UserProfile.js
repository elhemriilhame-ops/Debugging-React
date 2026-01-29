function UserProfile({ user }) {
  return (
    <div>
      <p>Name: {user.name}</p>
      <p>Age: {user.age}</p> {/* undefined bug */}
    </div>
  );
}

export default UserProfile;
