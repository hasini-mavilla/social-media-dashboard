
import { useState } from "react";
import "./App.css";

const initialPosts = [
  { id: 1, title: "Welcome to our new collection!", platform: "Instagram", likes: 1240, comments: 86, status: "Published" },
  { id: 2, title: "5 tips to grow your audience", platform: "Facebook", likes: 890, comments: 42, status: "Published" },
  { id: 3, title: "Our latest product launch", platform: "LinkedIn", likes: 650, comments: 31, status: "Scheduled" },
];

const navItems = [
  { name: "Overview", icon: "▦" },
  { name: "Analytics", icon: "◷" },
  { name: "Posts", icon: "▤" },
  { name: "Messages", icon: "✉" },
  { name: "Settings", icon: "⚙" },
];

function App() {
  const [active, setActive] = useState("Overview");
  const [posts, setPosts] = useState(initialPosts);
  const [showForm, setShowForm] = useState(false);
  const [postTitle, setPostTitle] = useState("");
  const [platform, setPlatform] = useState("Instagram");
  const [dark, setDark] = useState(true);
  const [search, setSearch] = useState("");

  function addPost(e) {
    e.preventDefault();
    if (!postTitle.trim()) return;

    const newPost = {
      id: Date.now(),
      title: postTitle,
      platform,
      likes: 0,
      comments: 0,
      status: "Draft",
    };

    setPosts([newPost, ...posts]);
    setPostTitle("");
    setShowForm(false);
    setActive("Posts");
  }

  function deletePost(id) {
    setPosts(posts.filter((post) => post.id !== id));
  }

  const filteredPosts = posts.filter((post) =>
    post.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className={`app ${dark ? "dark" : "light"}`}>
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">S</div>
          <span>SocialSphere</span>
        </div>

        <p className="menu-label">MENU</p>

        <nav>
          {navItems.map((item) => (
            <button
              key={item.name}
              className={`nav-item ${active === item.name ? "selected" : ""}`}
              onClick={() => setActive(item.name)}
            >
              <span>{item.icon}</span>
              {item.name}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="profile">
            <div className="avatar">H</div>
            <div>
              <strong>Hasini</strong>
              <small>Administrator</small>
            </div>
          </div>
          <button className="theme-button" onClick={() => setDark(!dark)}>
            {dark ? "☀ Light Mode" : "☾ Dark Mode"}
          </button>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div>
            <p className="welcome">Welcome back, Hasini 👋</p>
            <h1>{active}</h1>
          </div>
          <div className="top-actions">
            <span className="today">● Live Dashboard</span>
            <button className="primary-btn" onClick={() => setShowForm(true)}>
              + Create Post
            </button>
          </div>
        </header>

        {active === "Overview" && (
          <>
            <section className="hero">
              <div>
                <span className="hero-tag">YOUR SOCIAL MEDIA AT A GLANCE</span>
                <h2>Manage your social presence smarter.</h2>
                <p>Track performance, understand your audience and grow your community.</p>
                <button className="hero-btn" onClick={() => setActive("Analytics")}>
                  View Analytics →
                </button>
              </div>
              <div className="hero-art">✦</div>
            </section>

            <section className="stats-grid">
              <Stat title="Total Followers" value="24,580" change="+12.8%" icon="♙" />
              <Stat title="Total Likes" value="18,420" change="+8.4%" icon="♡" />
              <Stat title="Comments" value="3,260" change="+6.2%" icon="☏" />
              <Stat title="Engagement Rate" value="7.85%" change="+2.1%" icon="↗" />
            </section>

            <section className="content-grid">
              <div className="panel chart-panel">
                <div className="panel-heading">
                  <div>
                    <h3>Audience Growth</h3>
                    <p>Follower performance over the week</p>
                  </div>
                  <span className="chart-badge">This week</span>
                </div>
                <div className="chart">
                  {[35, 52, 43, 68, 55, 82, 96].map((height, index) => (
                    <div className="chart-column" key={index}>
                      <div className="bar" style={{ height: `${height}%` }} />
                      <small>{["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][index]}</small>
                    </div>
                  ))}
                </div>
              </div>

              <div className="panel">
                <div className="panel-heading">
                  <div>
                    <h3>Platform Overview</h3>
                    <p>Audience by platform</p>
                  </div>
                </div>
                <div className="platform-list">
                  <Platform name="Instagram" count="12.4K" percent="75%" color="pink" />
                  <Platform name="Facebook" count="7.2K" percent="55%" color="blue" />
                  <Platform name="LinkedIn" count="3.1K" percent="35%" color="purple" />
                  <Platform name="YouTube" count="1.8K" percent="25%" color="red" />
                </div>
              </div>
            </section>

            <PostTable posts={posts.slice(0, 3)} onDelete={deletePost} />
          </>
        )}

        {active === "Analytics" && (
          <>
            <section className="stats-grid">
              <Stat title="Reach" value="85.2K" change="+14.5%" icon="◎" />
              <Stat title="Impressions" value="142K" change="+10.2%" icon="◉" />
              <Stat title="Profile Visits" value="9,840" change="+7.3%" icon="♙" />
              <Stat title="Shares" value="2,410" change="+5.8%" icon="↗" />
            </section>
            <div className="panel analytics-panel">
              <h3>Weekly Performance</h3>
              <p>Illustrative demo analytics data</p>
              <div className="chart large-chart">
                {[42, 65, 50, 78, 60, 88, 100].map((height, i) => (
                  <div className="chart-column" key={i}>
                    <div className="bar" style={{ height: `${height}%` }} />
                    <small>{["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][i]}</small>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {active === "Posts" && (
          <section className="panel">
            <div className="panel-heading">
              <div>
                <h3>Manage Posts</h3>
                <p>Create and manage your social content</p>
              </div>
              <button className="primary-btn" onClick={() => setShowForm(true)}>+ New Post</button>
            </div>
            <input
              className="search-input"
              placeholder="Search posts..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <PostTable posts={filteredPosts} onDelete={deletePost} />
          </section>
        )}

        {active === "Messages" && (
          <section className="panel">
            <h3>Messages</h3>
            <p className="muted">Demo message inbox</p>
            {[
              ["Priya Sharma", "Your latest post looks amazing!", "2 min ago"],
              ["Rahul Kumar", "Can you share more details?", "1 hour ago"],
              ["Ananya Reddy", "Thank you for the update.", "Yesterday"],
            ].map((message) => (
              <div className="message" key={message[0]}>
                <div className="avatar">{message[0][0]}</div>
                <div><strong>{message[0]}</strong><p>{message[1]}</p></div>
                <small>{message[2]}</small>
              </div>
            ))}
          </section>
        )}

        {active === "Settings" && (
          <section className="panel settings-panel">
            <h3>Settings</h3>
            <p>Personalize your dashboard.</p>
            <div className="setting-row">
              <span>Dark theme</span>
              <button className="secondary-btn" onClick={() => setDark(!dark)}>
                {dark ? "Enabled" : "Disabled"}
              </button>
            </div>
            <div className="setting-row">
              <span>Account name</span>
              <strong>Hasini</strong>
            </div>
            <div className="setting-row">
              <span>Account type</span>
              <strong>Administrator</strong>
            </div>
          </section>
        )}

        <footer>© 2026 SocialSphere · Social Media Dashboard · Demo Project</footer>
      </main>

      {showForm && (
        <div className="modal-backdrop" onClick={() => setShowForm(false)}>
          <form className="modal" onSubmit={addPost} onClick={(e) => e.stopPropagation()}>
            <h2>Create a Post</h2>
            <label>Post content</label>
            <textarea
              value={postTitle}
              onChange={(e) => setPostTitle(e.target.value)}
              placeholder="Write something for your audience..."
              required
            />
            <label>Platform</label>
            <select value={platform} onChange={(e) => setPlatform(e.target.value)}>
              <option>Instagram</option>
              <option>Facebook</option>
              <option>LinkedIn</option>
              <option>YouTube</option>
            </select>
            <div className="modal-actions">
              <button type="button" className="secondary-btn" onClick={() => setShowForm(false)}>Cancel</button>
              <button type="submit" className="primary-btn">Save Post</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

function Stat({ title, value, change, icon }) {
  return (
    <div className="stat-card">
      <div className="stat-top"><span>{title}</span><span className="stat-icon">{icon}</span></div>
      <h2>{value}</h2>
      <p><strong>{change}</strong> <span>from last week</span></p>
    </div>
  );
}

function Platform({ name, count, percent, color }) {
  return (
    <div className="platform-item">
      <div className="platform-info"><strong>{name}</strong><span>{count}</span></div>
      <div className="progress-track"><div className={`progress-fill ${color}`} style={{ width: percent }} /></div>
    </div>
  );
}

function PostTable({ posts, onDelete }) {
  return (
    <div className="panel posts-panel">
      <div className="panel-heading">
        <div><h3>Recent Posts</h3><p>Your latest social content</p></div>
      </div>
      {posts.length === 0 ? <p className="muted">No posts found.</p> : posts.map((post) => (
        <div className="post-row" key={post.id}>
          <div className="post-symbol">▤</div>
          <div className="post-details">
            <strong>{post.title}</strong>
            <small>{post.platform} · {post.status}</small>
          </div>
          <div className="post-numbers">♡ {post.likes} &nbsp; ☏ {post.comments}</div>
          <button className="delete-btn" onClick={() => onDelete(post.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default App;
