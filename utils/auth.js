// Sample users data for local testing
const sampleUsers = [
  {
    objectData: {
      Email: 'super1@system.com',
      Password: 'super123',
      Name: 'Super Usuario 1',
      Role: 'superuser',
      Photo: ''
    }
  },
  {
    objectData: {
      Email: 'super2@system.com',
      Password: 'super456',
      Name: 'Super Usuario 2',
      Role: 'superuser',
      Photo: ''
    }
  },
  {
    objectData: {
      Email: 'admin1@system.com',
      Password: 'admin123',
      Name: 'Administrador 1',
      Role: 'admin',
      Photo: ''
    }
  },
  {
    objectData: {
      Email: 'admin2@system.com',
      Password: 'admin456',
      Name: 'Administrador 2',
      Role: 'admin',
      Photo: ''
    }
  },
  {
    objectData: {
      Email: 'user1@system.com',
      Password: 'user123',
      Name: 'Usuario 1',
      Role: 'user',
      Photo: ''
    }
  },
  {
    objectData: {
      Email: 'user2@system.com',
      Password: 'user456',
      Name: 'Usuario 2',
      Role: 'user',
      Photo: ''
    }
  }
];

async function authenticateUser(email, password) {
  try {
    console.log('=== Starting Authentication ===');
    console.log('Email:', email);
    console.log('Password length:', password.length);

    // Validate input
    if (!email || !password) {
      console.log('Missing email or password');
      return null;
    }

    // Use local sample users instead of database fetch
    console.log('Using local sample users...');
    const response = { items: sampleUsers };
    console.log('Database response:', response);
    console.log('Total users in database:', response.items.length);

    // Log all users for debugging
    response.items.forEach((u, index) => {
      console.log(`User ${index + 1}:`, {
        email: u.objectData.Email,
        name: u.objectData.Name,
        role: u.objectData.Role
      });
    });

    // Find matching user
    const user = response.items.find(u => {
      const userEmail = u.objectData.Email;
      const userPassword = u.objectData.Password;
      const emailMatch = userEmail === email;
      const passwordMatch = userPassword === password;

      console.log(`Checking ${userEmail}:`, {
        emailMatch,
        passwordMatch
      });

      return emailMatch && passwordMatch;
    });

    if (user) {
      console.log('✓ Authentication successful!');
      console.log('User:', user.objectData.Name);
      console.log('Role:', user.objectData.Role);
      return user;
    } else {
      console.log('✗ Authentication failed - no matching credentials');
      return null;
    }
  } catch (error) {
    console.error('=== Authentication Error ===');
    console.error('Error type:', error.name);
    console.error('Error message:', error.message);
    console.error('Full error:', error);
    throw error;
  }
}

function getCurrentUser() {
  try {
    const userStr = localStorage.getItem('currentUser');
    return userStr ? JSON.parse(userStr) : null;
  } catch (error) {
    console.error('Get current user error:', error);
    return null;
  }
}

function logout() {
  localStorage.removeItem('currentUser');
}