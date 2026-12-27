import UserCRUD from "./components/UserCRUD/UserCRUD";
import "./App.css";

export default function App() {
  return (
    <>
      <header className="app-header">
        <h1>User CRUD</h1>
        <p>Create, read, update, and delete users with Axios</p>
      </header>
      <main className="page">
        <UserCRUD />
      </main>
    </>
  );
}
