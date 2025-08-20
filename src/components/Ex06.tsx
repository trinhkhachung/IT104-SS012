import React from "react";

const Header: React.FC = () => (
  <div
    style={{
      background: "#d3d7dc",
      height: 48,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontWeight: 500,
      color: "#000000",
    }}
  >
    Header
  </div>
);

const Menu: React.FC = () => (
  <div
    style={{
      width: 150,
      background: "#173881",
      color: "#fff",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    }}
  >
    Menu
  </div>
);

const Main: React.FC = () => (
  <div
    style={{
      background: "#fff",
      border: "1px solid #e5e8ee",
      flex: 1,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      margin: 10,
      color: "#000000",
    }}
  >
    Main
  </div>
);

const Footer: React.FC = () => (
  <div
    style={{
      background: "#c9d1db",
      height: 44,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: "#000000",
    }}
  >
    Footer
  </div>
);

const AdminIndex: React.FC = () => {
  return (
    <div style={{ height: "100vh", width: "100vw", display: "flex", flexDirection: "column" }}>
      {/* Header */}
      <Header />

      {/* Content */}
      <div style={{ display: "flex", flex: 1, background: "#f1f2f5", width: "100%" }}>
        <Menu />
        <div style={{ flex: 1, display: "flex", flexDirection: "column", width: "100%" }}>
          <Main />
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default AdminIndex;