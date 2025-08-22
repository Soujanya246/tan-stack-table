import React from "react";
import { Tabledata } from "./Tabledata";
import { ColumnDef } from "@tanstack/react-table";
import "./App.css";

type User = {
  id: number;
  name: string;
  email: string;
  age: number;
};


const users: User[] = [
  { id: 1, name: "Soujanya", email: "soujanya@example.com", age: 25 },
  { id: 2, name: "Sirisha", email: "sirisha@example.com", age: 28 },
  { id: 3, name: "Sahithya", email: "sahithya@example.com", age: 22 },
  { id: 4, name: "Radhika", email: "radhika@example.com", age: 30 },
  { id: 5, name: "Poorvika", email: "poorvika@example.com", age: 27 },
  { id: 6, name: "Sowjanya", email: "sowjanya2@example.com", age: 26 },
];

const columns: ColumnDef<User>[] = [
  { accessorKey: "id", header: "ID" },
  { accessorKey: "name", header: "Name" },
  { accessorKey: "email", header: "Email" },
  { accessorKey: "age", header: "Age" },
];

export default function App() {
  return (
    <div className="app-container">
      <h1 className="app-heading">Users List</h1>
      <Tabledata data={users} columns={columns} initialPageSize={3} />
    </div>
  );
}
