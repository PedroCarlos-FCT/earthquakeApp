
export const getRoleDisplayName = (role, USER_ROLES) => {
  switch (role) {
    case USER_ROLES.ADMIN:
      return 'Administrator';
    case USER_ROLES.VIEWER:
      return 'Viewer';
    default:
      console.error(`Unknown role: ${role}`);
      return 'Unknown';
  }
};

export const getRoleColor = (role, USER_ROLES) => {
  switch (role) {
    case USER_ROLES.ADMIN:
      return 'bg-red-100 text-red-800';
    case USER_ROLES.VIEWER:
      return 'bg-blue-100 text-blue-800';
    default:
    console.error(`Unknown role: ${role}`);
      return 'bg-gray-100 text-gray-800';
  }
};
