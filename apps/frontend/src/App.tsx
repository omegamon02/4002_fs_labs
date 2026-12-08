import { useEffect, useState, type ReactElement } from 'react';
import { SignedIn, SignedOut } from '@clerk/clerk-react';
import { useQuery } from '@tanstack/react-query';
import { EmployeeDirectory } from './components/EmployeeDirectory';
import { AddEmployeeForm } from './components/AddEmployeeForm';
import { AddOrganizationRoleForm } from './components/AddOrganizationRoleForm';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Organization } from './components/Organization';
import { SignInPrompt } from './components/SignInPrompt';
import { employeeService } from './services/employeeService';
import { organizationService } from './services/organizationService';
import { departmentQueryKey, organizationQueryKey } from './queryKeys';
import type { Department, OrganizationRecord } from './types';

export function App(): ReactElement {
  const [path, setPath] = useState(window.location.pathname);
  const departmentsQuery = useQuery<Department[]>({
    queryKey: departmentQueryKey,
    queryFn: employeeService.getDepartments,
  });
  const organizationQuery = useQuery<OrganizationRecord[]>({
    queryKey: organizationQueryKey,
    queryFn: organizationService.getOrganization,
  });
  const departments = departmentsQuery.data ?? [];
  const organizationRoles = organizationQuery.data ?? [];
  const isLoading = departmentsQuery.isLoading || organizationQuery.isLoading;
  const loadError = departmentsQuery.error ?? organizationQuery.error;

  useEffect(() => {
    function updatePath(): void {
      setPath(window.location.pathname);
    }

    window.addEventListener('popstate', updatePath);
    return () => window.removeEventListener('popstate', updatePath);
  }, []);

  async function retryLoading(): Promise<void> {
    await Promise.all([departmentsQuery.refetch(), organizationQuery.refetch()]);
  }

  return (
    <div className="app-shell">
      <Header
        pageTitle={path === '/organization' ? 'Organization' : 'Employee Directory'}
        intro={path === '/organization' ? 'Pixell River Financial leadership and management' : 'Pixell River Financial staff directory'}
      />
      {isLoading ? (
        <main className="directory" role="status">Loading data from the server...</main>
      ) : loadError ? (
        <main className="directory" role="alert">
          <p className="form-error">{loadError instanceof Error ? loadError.message : 'Could not load data from the server.'}</p>
          <button type="button" onClick={() => void retryLoading()}>Try again</button>
        </main>
      ) : path === '/organization' ? (
        <>
          <Organization roles={organizationRoles} />
          <SignedIn>
            <AddOrganizationRoleForm departments={departments} />
          </SignedIn>
          <SignedOut><SignInPrompt /></SignedOut>
        </>
      ) : (
        <>
          <EmployeeDirectory departments={departments} />
          <SignedIn>
            <AddEmployeeForm departments={departments} />
          </SignedIn>
          <SignedOut><SignInPrompt /></SignedOut>
        </>
      )}
      <Footer />
    </div>
  );
}