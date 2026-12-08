import { useState, type FormEvent, type ReactElement } from 'react';
import { useAuth } from '@clerk/clerk-react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useFormInput } from '../hooks/useFormInput';
import { employeeService } from '../services/employeeService';
import { departmentQueryKey } from '../queryKeys';
import type { Department, Employee } from '../types';

interface AddEmployeeFormProps {
  departments: Department[];
}

export function AddEmployeeForm({ departments }: AddEmployeeFormProps): ReactElement {
  const { getToken } = useAuth();
  const queryClient = useQueryClient();
  const [requestError, setRequestError] = useState('');
  const firstName = useFormInput('');
  const lastName = useFormInput('');
  const title = useFormInput('');
  const departmentName = useFormInput('');
  const createEmployee = useMutation({
    mutationFn: async (input: { departmentName: string; employee: Employee }) => {
      const sessionToken = await getToken();
      if (!sessionToken) {
        throw new Error('Sign in before adding an employee.');
      }
      return employeeService.createEmployee(input.departmentName, input.employee, sessionToken);
    },
    onSuccess: (result) => {
      if (result.success) {
        void queryClient.invalidateQueries({ queryKey: departmentQueryKey });
      }
    },
  });

  async function handleSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    setRequestError('');
    const employee: Employee = {
      firstName: firstName.value,
      lastName: lastName.value,
      ...(title.value.trim() ? { title: title.value } : {}),
    };
    try {
      const result = await createEmployee.mutateAsync({ departmentName: departmentName.value, employee });

      if (!result.success) {
        firstName.validate(() => result.errors.firstName ? [result.errors.firstName] : []);
        departmentName.validate(() => result.errors.department ? [result.errors.department] : []);
        if (result.message) {
          setRequestError(result.message);
        }
        return;
      }

      firstName.reset();
      lastName.reset();
      title.reset();
      departmentName.reset();
    } catch (error) {
      setRequestError(error instanceof Error ? error.message : 'Could not add the employee.');
    }
  }

  return (
    <section className="add-employee" aria-labelledby="add-employee-heading">
      <div className="add-employee-intro">
        <span className="section-label">Directory update</span>
        <h2 id="add-employee-heading">Add an employee</h2>
      </div>
      <form onSubmit={handleSubmit} noValidate>
        {requestError && <p className="form-error" role="alert">{requestError}</p>}
        <label>
          First name
          <input
            type="text"
            value={firstName.value}
            onChange={(event) => firstName.setValue(event.target.value)}
            aria-invalid={firstName.messages.length > 0}
            aria-describedby={firstName.messages.length > 0 ? 'first-name-error' : undefined}
          />
          {firstName.messages[0] && <span className="form-error" id="first-name-error">{firstName.messages[0]}</span>}
        </label>
        <label>
          Last name
          <input type="text" value={lastName.value} onChange={(event) => lastName.setValue(event.target.value)} />
        </label>
        <label>
          Title <span className="optional">(optional)</span>
          <input type="text" value={title.value} onChange={(event) => title.setValue(event.target.value)} />
        </label>
        <label>
          Department
          <select
            value={departmentName.value}
            onChange={(event) => departmentName.setValue(event.target.value)}
            aria-invalid={departmentName.messages.length > 0}
            aria-describedby={departmentName.messages.length > 0 ? 'department-error' : undefined}
          >
            <option value="">Select a department</option>
            {departments.map((department) => <option key={department.name} value={department.name}>{department.name}</option>)}
          </select>
          {departmentName.messages[0] && <span className="form-error" id="department-error">{departmentName.messages[0]}</span>}
        </label>
        <button type="submit" disabled={createEmployee.isPending}>{createEmployee.isPending ? 'Adding...' : 'Add employee'}</button>
      </form>
    </section>
  );
}