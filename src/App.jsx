import React, { useState } from 'react';
import { FaSearch } from 'react-icons/fa';
import './App.css';
import studentData from './marks';

const App = () => {
  const [regNo, setRegNo] = useState('');
  const [student, setStudent] = useState(null);
  const [error, setError] = useState('');

  const handleSearch = () => {
    // Clear previous state
    setError('');
    setStudent(null);

    // Validate format (case-insensitive)
    const regPattern = /^DCM-\d{5}-\d{5}$/i;
    if (!regPattern.test(regNo)) {
      setError('Invalid registration number format.');
      setRegNo(''); // Clear input box
      return;
    }

    // Case-insensitive search
    const foundStudent = studentData.find(
      s => s.regNo.toLowerCase() === regNo.toLowerCase()
    );

    if (foundStudent) {
      setStudent(foundStudent);
    } else {
      setError('No student found with that registration number.');
    }

    // Clear input box
    setRegNo('');
  };

  return (
    <div className="app-container">
      <h2>PHYSIOLOGY MARKS 1.1 MAY INTAKE</h2>
      <h3>End Of Sem One</h3>

      <div className="search-box">
        <input
          type="text"
          placeholder="Enter Reg no: DCM-25014-1234"
          className="search-input"
          value={regNo}
          onChange={(e) => setRegNo(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              handleSearch();
            }
          }}
        />
        <button className="search-button" onClick={handleSearch}>
          <FaSearch />
        </button>
      </div>

      {error && <p className="error-message">{error}</p>}

      {student && (
        <table className="marks-table">
          <thead>
            <tr>
              <th>Reg No</th>
              <th>CAT</th>
              <th>End Sem</th>
              <th>Cumulative</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>{student.regNo}</td>
              <td>{student.cat}</td>
              <td>{student.endSem}</td>
              <td style={{ color: student.cumulative < 50 ? 'red' : 'green' }}>
                {student.cumulative}
              </td>
            </tr>
          </tbody>
        </table>
      )}

      <h4>@muciri et al</h4>
    </div>
  );
};

export default App;
