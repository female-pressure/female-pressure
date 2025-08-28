# API Documentation

This document describes the REST API endpoints available in the female:pressure application.

## Base URL

All API endpoints are prefixed with `/api/`

## Authentication

The application uses NextAuth.js for authentication. Most endpoints require authentication via session cookies or JWT tokens.

## Endpoints

### Authentication API

#### `POST /api/auth/login`

Authenticate user credentials.

**Request Body:**

```json
{
  "email": "string",
  "password": "string"
}
```

**Response:**

- **200 OK**: Authentication successful

```json
{
  "result": "authentication_result"
}
```

- **400 Bad Request**: Invalid request data (ZodError)
- **401 Unauthorized**: Authentication failed

**Errors:**

- Invalid email/password format
- Invalid credentials
- Account not found

---

#### `POST /api/auth/reset-password-request`

Request password reset for a user account.

**Request Body:**

```json
{
  "email": "string"
}
```

**Response:**

- **200 OK**: Reset email sent successfully

```json
{
  "nextState": "success"
}
```

- **200 OK**: Old member account detected

```json
{
  "nextState": "old-member",
  "token": "base64_encoded_token"
}
```

- **200 OK**: Member status returned

```json
{
  "nextState": "member_status"
}
```

- **404 Not Found**: Email does not exist
- **500 Internal Server Error**: Multiple records found

---

#### `POST /api/auth/reset-password`

Reset user password using token.

**Request Body:**

```json
{
  "token": "string",
  "password": "string"
}
```

**Response:**

- **200 OK**: Password reset successful

```json
{
  "message": "password saved, please proceed to login"
}
```

- **400 Bad Request**: Invalid token, missing data, or password too short

**Validation:**

- Password minimum length: 8 characters
- Token must be valid and not expired

---

#### `POST /api/auth/verify-email-request`

Request email verification for member account.

**Request Body:**

```json
{
  "email": "string",
  "token": "string"
}
```

**Response:**

- **200 OK**: Verification email sent

```json
{
  "success": true
}
```

- **200 OK**: Error occurred

```json
{
  "success": false,
  "errors": ["error_message"]
}
```

**Token Validation:**

- Token must be base64 encoded encrypted member data
- Member must exist in database
- GDPR consent must be given
- Email verification hash valid for 60 minutes

**Error Cases:**

- Invalid token/member data
- Member not found
- Email already associated with another account
- Database constraint violations
- Email sending failures

---

#### `POST /api/auth/old-login-reset-password-request`

Handle password reset for legacy user accounts.

**Request Body:**

```json
{
  "oldLogin": "string",
  "token": "string"
}
```

**Response:**

- **200 OK**: Old login verified

```json
{
  "redirectTo": "/member/verify-email/{token}"
}
```

- **200 OK**: Invalid token

```json
{
  "success": false,
  "errors": ["invalid token. please start the process again."]
}
```

- **404 Not Found**: Username not found
- **500 Internal Server Error**: Multiple records found

---

#### `GET|POST /api/auth/[...nextauth]`

NextAuth.js authentication handlers. Handles OAuth flows, session management, and authentication callbacks.

**Supported Methods:** GET, POST  
**Path:** Dynamic route handling NextAuth.js authentication

### Member API

#### `POST /api/member-follow/{slug}`

Follow a member by their profile slug.

**Authentication:** Required (session)

**Path Parameters:**

- `slug`: Member profile slug

**Response:**

- **200 OK**: Follow action successful

```json
{
  "result": "follow_result"
}
```

- **404 Not Found**: User not authenticated or member not found

---

#### `DELETE /api/member-follow/{slug}`

Unfollow a member by their profile slug.

**Authentication:** Required (session)

**Path Parameters:**

- `slug`: Member profile slug

**Response:**

- **200 OK**: Unfollow action successful

```json
{
  "result": "unfollow_result"
}
```

- **404 Not Found**: User not authenticated or member not found

---

#### `GET /api/member-profile`

Get icon links for member profiles.

**Response:**

- **200 OK**: Icon links retrieved

```json
{
  "iconLinks": "icon_links_data"
}
```

---

#### `GET /api/member/random`

Get a random member profile.

**Response:**

- **200 OK**: Random member data

```json
{
  "randomMember": "member_data"
}
```

### Search API

#### `POST /api/member-search`

Search for members with various filters and criteria.

**Authentication:** Optional (affects results if logged in)

**Request Body:**

```json
{
  "term": "string",
  "genreCategoryFilters": ["string"],
  "genreFilters": ["string"],
  "workfieldFilters": ["string"],
  "locationFilters": [["continents"], ["countries"], ["cities"]],
  "offset": "number",
  "limit": "number",
  "order": "string"
}
```

**Query Parameters:**

- `term`: Search term (minimum 2 characters)
- `genreCategoryFilters`: Array of genre category filters
- `genreFilters`: Array of genre filters
- `workfieldFilters`: Array of work field filters
- `locationFilters`: Three-level location filters [continent, country, city]
- `offset`: Pagination offset (default: 0)
- `limit`: Results limit (default: 10,000)
- `order`: Sort order ("followed" for followed members first)

**Response:**

- **200 OK**: Search results

```json
{
  "total": "number",
  "results": ["member_search_results"]
}
```

**Search Logic:**

- Requires either search term (≥2 chars) or at least one filter
- Maximum 10,000 results
- Supports pagination with offset/limit
- "followed" order prioritizes followed members (requires authentication)

---

#### `POST /api/location-search`

Search for geographic locations.

**Request Body:**

```json
{
  "term": "string"
}
```

**Query Parameters:**

- `term`: Location search term (minimum 2 characters)

**Response:**

- **200 OK**: Location results (max 25)

```json
["location_data_array"]
```

**Search Constraints:**

- Minimum search term length: 2 characters
- Maximum results: 25 locations
- Returns empty array for invalid/short terms

## Data Models

### Request/Response Types

#### Authentication Data Types

- **Email**: Valid email address format
- **Password**: Minimum 8 characters for resets
- **Token**: Base64 encoded encrypted data

#### Member Search

- **Filters**: Arrays of filter values
- **LocationFilters**: Three-tier structure [continent, country, city]
- **Pagination**: Offset-based with configurable limits

#### Error Responses

```json
{
  "error": "string",
  "errors": ["string"],
  "success": false
}
```

## Security Considerations

### Authentication Security

- JWT-based sessions via NextAuth.js
- Encrypted member tokens for sensitive operations
- Password reset tokens with expiration (configurable)
- Email verification with 60-minute validity

### Input Validation

- Zod schema validation for all inputs
- Minimum length requirements for search terms
- SQL injection protection via parameterized queries
- GDPR consent validation for email operations

### Rate Limiting

- Search result limits (10,000 members, 25 locations)
- Token expiration for security operations
- Database constraint enforcement

## Error Handling

### Common HTTP Status Codes

- **200 OK**: Successful operation
- **400 Bad Request**: Invalid input data or validation errors
- **401 Unauthorized**: Authentication failed or required
- **404 Not Found**: Resource not found or user not authorized
- **500 Internal Server Error**: Database errors or unexpected failures

### Error Response Format

Most endpoints return structured error responses with detailed messages for client-side error handling and user feedback.
