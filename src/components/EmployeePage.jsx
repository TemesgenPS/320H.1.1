import Header from "./Header";

function EmployeePage() {
  return (
    <div className="employee-page">
      <Header title="Employee" />

      <div className="julie-detail"> 
        <div className="julie-top">
        <div className="julie-picture">
          <img src="https://randomuser.me/api/portraits/women/2.jpg" alt="Julie Taylor" className="julie-avatar" />
        </div>
        <div className="julie-text">
            <h2>Julie Taylor</h2>
            <p>VP of Marketing</p>
        </div>
        </div>
        <div className="julie-contact">
        <div className="julie-office">
            <h4>Call Office</h4>
            <p>781-000-0002</p>
        </div>
        <div className="julie-mobile">
            <h4>Call Mobile</h4>
            <p>617-000-0002</p>
        </div>
        <div className="julie-sms">
            <h4>SMS</h4>
            <p>617-000-0002</p>
        </div>
        <div className="julie-email">
            <h4>Email</h4>
            <p>jtaylor@fakeemail.com</p>
        </div>
        </div>
      </div>
    </div>
  );
}

export default EmployeePage;
