import React from "react";

const Header: React.FC = () => (
  <div
    style={{
      background: "#d3d7dc",
      height: 60,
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
      background: "#2e7d32",
      color: "#ffffff",
      height: "calc(100vh - 104px)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    }}
  >
    Menu
  </div>
);

const Navbar: React.FC = () => (
  <div
    style={{
      background: "#757575",
      height: 44,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: "#ffffff",
    }}
  >
    Navigation
  </div>
);

const Main: React.FC = () => {
  const carts = Array(16)
    .fill(null)
    .map((_, index) => (
      <div
        key={index}
        style={{
          height: 150, // cart to hơn
          background: "#ffebee",
          border: "1px solid #ccc",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          margin: 5,
          color: "#000000",
          fontSize: 18,
          fontWeight: "bold",
        }}
      >
        Cart
      </div>
    ));

  return (
    <div
      style={{
        flex: 1,
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)", // 4 cột cân đối
        gridTemplateRows: "repeat(4, 1fr)",
        padding: 10,
        background: "#fff",
        gap: 10,
      }}
    >
      {carts}
    </div>
  );
};

const Article: React.FC = () => (
  <div
    style={{
      width: 150,
      background: "#42a5f5",
      height: "calc(100vh - 104px)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: "#000000",
    }}
  >
    Article
  </div>
);

const UserLayout: React.FC = () => {
  return (
    <div
      style={{
        height: "100vh",
        width: "100vw",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Header */}
      <Header />

      {/* Navbar */}
      <Navbar />

      {/* Content */}
      <div style={{ display: "flex", flex: 1, width: "100%" }}>
        <Menu />
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            width: "100%",
            padding: 10,
          }}
        >
          <Main />
        </div>
        <Article />
      </div>
    </div>
  );
};

export default UserLayout;
