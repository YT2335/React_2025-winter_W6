import { NavLink, Outlet, useNavigate } from "react-router-dom";
import axios from "axios";

function FrontendLayout({ isAuth, setIsAuth }) {
  const navigate = useNavigate();

  const logout = () => {
    document.cookie =
      "crystalToken=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    delete axios.defaults.headers.common.Authorization;
    setIsAuth(false);
    navigate("/login");
  };

  const footerData = [
    {
      title: "CATEGORY",
      items: [
        { label: "手鍊", link: "/category/bracelet" },
        { label: "戒指", link: "/category/ring" },
        { label: "擺飾", link: "/category/decor" },
      ],
    },
    {
      title: "COLLECTIONS",
      items: [
        { label: "十二星座", link: "/collection/zodiac" },
        { label: "生命靈數", link: "/collection/life-number" },
        { label: "紫微斗數", link: "/collection/ziwei" },
      ],
    },
    {
      title: "ABOUT CINDY CRYSTAL",
      items: [
        { label: "購物須知", link: "/about/shopping" },
        { label: "售後服務", link: "/service" },
        { label: "保養方式", link: "/about/care" },
      ],
    },
  ];

  const socialLinks = [
    { icon: "bi-facebook", link: "https://www.facebook.com/?locale=zh_TW" },
    {
      icon: "bi-instagram",
      link: "https://www.instagram.com/",
    },
    { icon: "bi-line", link: "https://www.line.me/tw/" },
  ];

  return (
    <div className="d-flex flex-column min-vh-100">
      <header>
        <nav className="navbar navbar-expand-lg navbar-light bg-light mb-5">
          <div className="container">
            <NavLink className="navbar-brand" to="/">
              CINDY CRYSTAL
            </NavLink>
            <ul className="navbar-nav me-auto">
              <li className="nav-item">
                <NavLink className="nav-link" to="product">
                  ALL ITEMS
                </NavLink>
              </li>
              <li className="nav-item">
                <span className="nav-link">CATEGORY</span>
              </li>
              <li className="nav-item">
                <span className="nav-link">COLLECTIONS</span>
              </li>
            </ul>
            <ul className="navbar-nav">
              <li className="nav-item">
                <NavLink className="nav-link" to="cart">
                  <i className="bi bi-handbag fs-3"></i>
                </NavLink>
              </li>
              <li className="nav-item">
                {isAuth ? (
                  <button className="nav-link btn btn-link" onClick={logout}>
                    <i className="bi bi-box-arrow-right fs-3"></i>
                  </button>
                ) : (
                  <NavLink className="nav-link" to="login">
                    <i className="bi bi-person fs-3"></i>
                  </NavLink>
                )}
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="productlist">
                  <i className="bi bi-shop fs-3"></i>
                </NavLink>
              </li>
            </ul>
          </div>
        </nav>
      </header>
      <main className="flex-grow-1">
        <Outlet />
      </main>
      <footer className="bg-light border-bottom mt-3">
        <div className="container">
          <div className="row g-4">
            {footerData.map((section) => (
              <div className="col-12 col-md-6 col-lg-3" key={section.title}>
                <h2 className="mb-3 fw-bold fs-5">{section.title}</h2>

                <ul className="list-unstyled mb-0">
                  {section.items.map((item) => (
                    <li className="mb-2" key={item.label}>
                      <NavLink
                        to={item.link}
                        className="text-dark text-decoration-none"
                      >
                        {item.label}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* FOLLOW US */}
            <div className="col-12 col-md-6 col-lg-3">
              <h2 className="mb-3 fw-bold fs-5">FOLLOW US</h2>
              <ul className="list-unstyled d-flex mb-0">
                {socialLinks.map((item, index) => (
                  <li className="me-3" key={index}>
                    <a href={item.link} className="text-dark" target="_blank">
                      <i className={`bi ${item.icon} fs-4`}></i>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </footer>
      {/* Copyright */}
      <div className="bg-light text-center py-3">
        <p className="mb-0 fs-6 text-nowrap">
          © 2026 CINDY CRYSTAL All rights reserved.
        </p>
      </div>
    </div>
  );
}

export default FrontendLayout;
