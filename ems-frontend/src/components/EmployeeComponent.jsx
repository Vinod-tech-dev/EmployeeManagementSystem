import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { createEmployee, getEmployee, updateEmployee } from '../services/EmployeeService';

const EmployeeComponent = () => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');

  const [errors, setErrors] = useState({
    firstName: '',
    lastName: '',
    email: ''
  });

  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    if (id) {
      getEmployee(id).then((response) => {
        const emp = response.data;
        setFirstName(emp.firstName || '');
        setLastName(emp.lastName || '');
        setEmail(emp.email || '');
      }).catch(error => {
        console.error('Error fetching employee:', error);
      });
    }
  }, [id]);

  function validateForm() {
    let valid = true;
    const errorsCopy = { ...errors };

    if (firstName.trim()) {
      errorsCopy.firstName = '';
    } else {
      errorsCopy.firstName = 'First name is required';
      valid = false;
    }

    if (lastName.trim()) {
      errorsCopy.lastName = '';
    } else {
      errorsCopy.lastName = 'Last name is required';
      valid = false;
    }

    if (email.trim()) {
      errorsCopy.email = '';
    } else {
      errorsCopy.email = 'Email is required';
      valid = false;
    }

    setErrors(errorsCopy);
    return valid;
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!validateForm()) return;

    const employee = { firstName, lastName, email };

    if (id) {
      updateEmployee(id, employee).then(() => {
        navigate('/employees');
      }).catch(console.error);
    } else {
      createEmployee(employee).then(() => {
        navigate('/employees');
      }).catch(console.error);
    }
  }

  return (
    <div className='container'>
      <div className='row'>
        <div className='card col-md-6 offset-md-3'>
          <h2 className='text-center mt-3'>{id ? 'Update Employee' : 'Add Employee'}</h2>
          <div className='card-body'>
            <form onSubmit={handleSubmit}>
              <div className='form-group mb-3'>
                <label className='form-label'>First Name</label>
                <input
                  type='text'
                  placeholder='Enter First Name'
                  className={`form-control ${errors.firstName ? 'is-invalid' : ''}`}
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                />
                {errors.firstName && <div className='invalid-feedback'>{errors.firstName}</div>}
              </div>

              <div className='form-group mb-3'>
                <label className='form-label'>Last Name</label>
                <input
                  type='text'
                  placeholder='Enter Last Name'
                  className={`form-control ${errors.lastName ? 'is-invalid' : ''}`}
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                />
                {errors.lastName && <div className='invalid-feedback'>{errors.lastName}</div>}
              </div>

              <div className='form-group mb-3'>
                <label className='form-label'>Email ID</label>
                <input
                  type='email'
                  placeholder='Enter Email'
                  className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                {errors.email && <div className='invalid-feedback'>{errors.email}</div>}
              </div>

              <button type='submit' className='btn btn-success'>Submit</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeComponent;
