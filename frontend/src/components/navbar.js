export default function Navbar(props) {
  return (
    <nav>
      <h2 id="nav-title">BookRater</h2>
      <div id="nav-link-container">
        <a className="nav-link" href="/" style={{ textDecoration: "none", margin: "12px" }}>Home</a>
        {props.loggedIn || <button className="nav-link" onClick={props.setShowLoginModal}>Login</button>}
        {props.loggedIn && <a className="nav-link" href="/reading_list" style={{ textDecoration: "none" }}>Reading List</a>}
        {props.loggedIn && <button className="nav-link" onClick={props.handleLogOut}>Logout</button>}
      </div>
    </nav>
  )
}