# User flows

## User Registration Flow
This flow illustrates the process of registering a new user into the system, covering all essential steps from form access to OTP delivery.

### Diagram

```mermaid
graph TD;
  A[User accesses Registration Form] --> B[Enter Name, Email, Password];
  B --> C[Check Email Uniqueness];
  C --> D[Trigger OTP Delivery];
```

## User Login Flow
This flow details the series of actions a verified user undertakes to log into the system securely, ensuring that only authorized access is granted.

### Diagram

```mermaid
graph TD;
  C[User Enters Credentials] --> F[Verify User Identity];
  F --> G[Grant Access];
```
