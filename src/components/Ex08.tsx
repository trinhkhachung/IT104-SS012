import React from "react";

const TableHeader: React.FC = () => (
  <thead>
    <tr style={{ background: "#e9ecef", color: "#000000" }}>
      <th style={{ padding: "10px", textAlign: "center" }}>STT</th>
      <th style={{ padding: "10px", textAlign: "center" }}>Họ và tên</th>
      <th style={{ padding: "10px", textAlign: "center" }}>Ngày sinh</th>
      <th style={{ padding: "10px", textAlign: "center" }}>Giới tính</th>
      <th style={{ padding: "10px", textAlign: "center" }}>Địa chỉ</th>
      <th style={{ padding: "10px", textAlign: "center" }}>Hành động</th>
    </tr>
  </thead>
);

const ActionButtons: React.FC = () => (
  <div style={{ display: "flex", gap: "5px" }}>
    <button style={{ padding: "5px 10px", background: "#fff", border: "1px solid #ccc", borderRadius: "4px", color: "#000000" }}>Sửa</button>
    <button style={{ padding: "5px 10px", background: "#dc3545", color: "#000000", border: "none", borderRadius: "4px" }}>Xóa</button>
  </div>
);

const TableRow: React.FC<{ data: { stt: number; name: string; dob: string; gender: string; address: string } }> = ({ data }) => (
  <tr style={{ borderBottom: "1px solid #dee2e6" }}>
    <td style={{ padding: "10px", textAlign: "center", color: "#000000" }}>{data.stt}</td>
    <td style={{ padding: "10px", textAlign: "center", color: "#000000" }}>{data.name}</td>
    <td style={{ padding: "10px", textAlign: "center", color: "#000000" }}>{data.dob}</td>
    <td style={{ padding: "10px", textAlign: "center", color: "#000000" }}>{data.gender}</td>
    <td style={{ padding: "10px", textAlign: "center", color: "#000000" }}>{data.address}</td>
    <td style={{ padding: "10px", textAlign: "center" }}><ActionButtons /></td>
  </tr>
);

const Table: React.FC = () => {
  const data = [
    { stt: 1, name: "Malcolm Lockyer", dob: "21/03/1961", gender: "Nam", address: "New york" },
    { stt: 2, name: "Maria", dob: "11/02/1990", gender: "Nữ", address: "London" },
  ];

  return (
    <div style={{ padding: "20px", background: "#f8f9fa", borderRadius: "8px" }}>
      <table style={{ width: "100%", borderCollapse: "collapse", background: "#fff", borderRadius: "8px", overflow: "hidden" }}>
        <TableHeader />
        <tbody>
          {data.map((row) => (
            <TableRow key={row.stt} data={row} />
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Table;