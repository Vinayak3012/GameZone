import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  ChevronDown,
  Gamepad2,
  LogOut,
  Menu,
  Trophy,
  UserRound,
  X,
  Zap,
} from "lucide-react";
import GameZoneLogo from "../assets/logo.png";

export default function Navbar({ options }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const navigate = useNavigate();
  const user = options.user;
  const playerName = user?.displayName || user?.email?.split("@")[0] || "Player";
  const initial = playerName.charAt(0).toUpperCase();

  const links = [
    { to: "/", label: "Daily Challenge", icon: Zap },
    { to: "/games", label: "Games", icon: Gamepad2 },
    ...(user
      ? [
          { to: "/leaderboard", label: "Leaderboard", icon: Trophy },
          { to: "/profile", label: "Profile", icon: UserRound },
        ]
      : []),
  ];

  const closeMenus = () => {
    setMenuOpen(false);
    setProfileOpen(false);
  };

  const renderLinks = () =>
    links.map(({ to, label, icon: Icon }) => (
      <NavLink
        key={to}
        to={to}
        end={to === "/"}
        onClick={closeMenus}
        className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
      >
        <Icon size={16} aria-hidden="true" />
        {label}
      </NavLink>
    ));

  return (
    <nav className="site-nav">
      <div className="nav-inner">
        <Link className="brand" to="/games" aria-label="GameZone games">
          <img src={GameZoneLogo} alt="GameZone" />
        </Link>

        <div className="nav-links">{renderLinks()}</div>

        <div className="nav-actions">
          {user ? (
            <div className="nav-profile">
              <button
                type="button"
                className="nav-profile-button"
                aria-expanded={profileOpen}
                aria-label={`Player menu for ${playerName}`}
                onClick={() => setProfileOpen((open) => !open)}
              >
                <span className="nav-avatar">{initial}</span>
                <span className="nav-profile-name">{playerName}</span>
                <ChevronDown size={15} aria-hidden="true" />
              </button>
              {profileOpen && (
                <div className="profile-menu">
                  <button
                    type="button"
                    onClick={() => {
                      navigate("/profile");
                      closeMenus();
                    }}
                  >
                    <UserRound size={15} aria-hidden="true" />
                    View profile
                  </button>
                  <button
                    type="button"
                    className="menu-logout"
                    onClick={() => {
                      closeMenus();
                      options.handleLogout();
                    }}
                  >
                    <LogOut size={15} aria-hidden="true" />
                    Sign out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              type="button"
              className="button-primary"
              onClick={() => navigate("/login")}
            >
              Sign in
            </button>
          )}
        </div>

        <button
          type="button"
          className="nav-menu-button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={19} /> : <Menu size={19} />}
        </button>
      </div>

      {menuOpen && (
        <div className="mobile-nav">
          {renderLinks()}
          {user ? (
            <button
              type="button"
              className="button-danger"
              onClick={() => {
                closeMenus();
                options.handleLogout();
              }}
            >
              <LogOut size={16} aria-hidden="true" />
              Sign out
            </button>
          ) : (
            <button
              type="button"
              className="button-primary"
              onClick={() => {
                navigate("/login");
                closeMenus();
              }}
            >
              <UserRound size={16} aria-hidden="true" />
              Sign in
            </button>
          )}
        </div>
      )}
    </nav>
  );
}
