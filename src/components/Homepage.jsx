import Header from "./Header";
import EmployeeList from "./EmployeeList";

function HomePage() {
  return (
    <div className="home-container">
      <Header title="Employee Directory" />

      <div className="search-bar">
        <input type="text" placeholder="Search..." />
      </div>

      <EmployeeList />
    </div>
  );
}

export default HomePage;
