import React, { useState, useEffect } from "react";
import { useAuth } from "../contexts/AuthContext";
import {
  getAllUsers,
  updateUserRole,
  USER_ROLES,
} from "../utils/userFirestore";
import { getRoleDisplayName, getRoleColor } from "../utils/roleUtils";
import {
  PageLayout,
  ErrorMessage,
  Button,
  LoadingSpinner,
} from "../components/ui";

const AdminPage = () => {
  const {
    user,
    userRole,
    logout,
    isAdmin,
    USER_ROLES: AUTH_USER_ROLES,
  } = useAuth();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [promoting, setPromoting] = useState(null);
  const [error, setError] = useState(null);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError(null);
      const allUsers = await getAllUsers();
      setUsers(allUsers);
    } catch (err) {
      console.error("Error fetching users:", err);
      setError("Failed to load users. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handlePromoteUser = async (userEmail, userRole) => {
    if (userRole !== USER_ROLES.VIEWER) {
      alert("Only viewers can be promoted to admin");
      return;
    }

    if (userEmail === user?.email) {
      console.error(
        "Should not be possible since a admin cannot promote themselves"
      );
      return;
    }

    if (
      !window.confirm(
        `Are you sure you want to promote ${userEmail} to admin? This will give them full administrative privileges.`
      )
    ) {
      return;
    }

    try {
      setPromoting(userEmail);
      await updateUserRole(userEmail, USER_ROLES.ADMIN);

      setUsers((prevUsers) =>
        prevUsers.map((u) =>
          u.email === userEmail
            ? { ...u, role: USER_ROLES.ADMIN, updatedAt: new Date() }
            : u
        )
      );

      alert("User promoted to admin successfully");
    } catch (err) {
      console.error("Error promoting user:", err);
      alert("Failed to promote user. Please try again.");
    } finally {
      setPromoting(null);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <PageLayout>
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900">User Management</h2>
        <p className="mt-2 text-gray-600">
          Manage users. Promote viewers to administrators.
        </p>
        <p className="mt-1 text-gray-400 text-sm">
          (Feature just to add functionality to the user roles)
        </p>
      </div>

      <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-3">
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">
                    Total Users
                  </dt>
                  <dd className="text-lg font-medium text-gray-900">
                    {users.length}
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">
                    Administrators
                  </dt>
                  <dd className="text-lg font-medium text-gray-900">
                    {users.filter((u) => u.role === USER_ROLES.ADMIN).length}
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">
                    Viewers
                  </dt>
                  <dd className="text-lg font-medium text-gray-900">
                    {users.filter((u) => u.role === USER_ROLES.VIEWER).length}
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>

      {error && (
        <ErrorMessage message={error} onRetry={fetchUsers} className="mb-4" />
      )}

      <div className="bg-white shadow overflow-hidden sm:rounded-md">
        {loading ? (
          <div className="text-center py-12">
            <LoadingSpinner size="lg" text="Loading users..." />
          </div>
        ) : users.length === 0 ? (
          <div className="text-center py-12">
            <p className="mt-2 text-gray-500">No users found</p>
          </div>
        ) : (
          <ul className="divide-y divide-gray-200">
            {users.map((userData) => (
              <li key={userData.email} className="px-4 py-4 sm:px-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <div className="h-10 w-10 rounded-full bg-gray-300 flex items-center justify-center">
                        <span className="text-sm font-medium text-gray-700">
                          {(userData.displayName ||
                            userData.email ||
                            "?")[0].toUpperCase()}
                        </span>
                      </div>
                    </div>
                    <div className="ml-4">
                      <div className="flex items-center space-x-2">
                        <p className="text-sm font-medium text-gray-900">
                          {userData.displayName || "No display name"}
                        </p>
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getRoleColor(
                            userData.role,
                            USER_ROLES
                          )}`}
                        >
                          {getRoleDisplayName(userData.role, USER_ROLES)}
                        </span>
                      </div>
                      <div className="flex items-center space-x-4 mt-1">
                        <p className="text-sm text-gray-500">
                          {userData.email}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    {userData.role === USER_ROLES.VIEWER &&
                    userData.email !== user?.email ? (
                      <Button
                        variant="primary"
                        size="sm"
                        loading={promoting === userData.email}
                        onClick={() =>
                          handlePromoteUser(userData.email, userData.role)
                        }
                      >
                        {promoting === userData.email
                          ? "Promoting..."
                          : "Promote to Admin"}
                      </Button>
                    ) : (
                      <span className="inline-flex items-center px-3 py-2 text-sm text-gray-500">
                        {userData.role === USER_ROLES.ADMIN
                          ? "Already Admin"
                          : "Cannot promote yourself"}
                      </span>
                    )}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </PageLayout>
  );
};

export default AdminPage;
