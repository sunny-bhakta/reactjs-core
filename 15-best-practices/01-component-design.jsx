// 01. Component Design Best Practices
// Single Responsibility Principle
// Composition over inheritance
// Small, focused components

// ❌ Bad: Large component doing too much
// function UserDashboard() {
//   // 200+ lines of code
//   // Handles user data, posts, comments, settings, etc.
// }

// ✅ Good: Small, focused components
function UserProfile({ user }) {
  return (
    <div>
      <Avatar src={user.avatar} />
      <UserName name={user.name} />
      <UserBio bio={user.bio} />
    </div>
  );
}

function UserPosts({ posts }) {
  return (
    <div>
      {posts.map(post => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
}

function UserDashboard({ user, posts }) {
  return (
    <div>
      <UserProfile user={user} />
      <UserPosts posts={posts} />
    </div>
  );
}

// Placeholder components
function Avatar({ src }) {
  return <img src={src} alt="Avatar" />;
}

function UserName({ name }) {
  return <h2>{name}</h2>;
}

function UserBio({ bio }) {
  return <p>{bio}</p>;
}

function PostCard({ post }) {
  return <div>{post.title}</div>;
}

export { UserProfile, UserPosts, UserDashboard };

