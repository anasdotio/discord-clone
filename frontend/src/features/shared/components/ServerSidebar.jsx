import "./ServerSidebar.css";

const servers = [
  { name: "Gather", initials: "G", color: "lavender", active: true },
  { name: "Creative corner", initials: "cc", color: "coral" },
  { name: "Game night", initials: "GN", color: "blue" },
  { name: "The garden club", initials: "🌱", color: "mint" },
  { name: "Late night music", initials: "♫", color: "gold" },
];

function ServerSidebar() {
  return (
    <main className="server-sidebar-screen">
      <aside className="server-sidebar" aria-label="Discord sidebar">
        <nav className="server-sidebar__servers" aria-label="Your servers">
          <ul className="server-sidebar__list">
            {servers.map((server) => (
              <li
                className={`server-sidebar__item${server.active ? " is-active" : ""}`}
                key={server.name}
              >
                <span
                  className={`server-sidebar__server-icon server-sidebar__server-icon--${server.color}`}
                  role="img"
                  aria-label={server.name}
                  title={server.name}
                >
                  {server.initials}
                </span>
              </li>
            ))}

            <li className="server-sidebar__item server-sidebar__item--create">
              <span
                className="server-sidebar__create-icon"
                role="img"
                aria-label="Create a server"
                title="Create a server"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </span>
            </li>
          </ul>
        </nav>

        <div className="server-sidebar__profile" aria-label="Profile">
          <span
            className="server-sidebar__profile-icon"
            role="img"
            aria-label="Your profile"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="8" r="3.25" />
              <path d="M5.5 19a6.5 6.5 0 0 1 13 0" />
            </svg>
          </span>
          <span
            className="server-sidebar__online-indicator"
            aria-label="Online"
          />
        </div>
      </aside>
    </main>
  );
}

export default ServerSidebar;
