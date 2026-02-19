function EmployeeList() {
  const employees = [
    { name: "James King", title: "President and CEO", picture: "https://randomuser.me/api/portraits/men/1.jpg" },
    { name: "Julie Taylor", title: "VP of Sales", picture: "https://randomuser.me/api/portraits/women/2.jpg" },
    { name: "Eugene Lee", title: "CFO", picture: "https://randomuser.me/api/portraits/men/3.jpg" },
    { name: "John Williams", title: "VP of Engineering", picture: "https://randomuser.me/api/portraits/men/4.jpg" },
    { name: "Ray Moore", title: "VP of Sales", picture: "https://randomuser.me/api/portraits/men/5.jpg" },
    { name: "Paul Jones", title: "QA Manager", picture: "https://randomuser.me/api/portraits/men/6.jpg" }
  ];

  return (
    <div className="employee-list">
      {employees.map((employee, index) => (
        <div key={index} className="employee-item">
            <img 
            src={employee.picture} 
            alt={employee.name} 
            className="avatar"
            />

            <div className="employee-details">
                <h3>{employee.name}</h3>
                <p>{employee.title}</p>
            </div>
        </div>
      ))}
    </div>
  );
}

export default EmployeeList;
