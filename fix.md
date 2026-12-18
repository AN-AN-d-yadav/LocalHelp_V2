# LocalHelp – Task Lifecycle Fix Checklist

## 1. Critical Fixes

- [ ] **Concurrent Task Acceptance:** Prevent two helpers from accepting the same task simultaneously using database transactions and row locking.
- [ ] **OTP Attempt Limit:** Restrict the number of incorrect OTP attempts.
- [ ] **OTP Input Validation:** Handle missing, empty, and incorrectly formatted OTP values.
- [ ] **Atomic Completion:** Perform OTP verification, OTP record update, and task completion within a single database transaction.
- [ ] **Atomic OTP Generation:** Ensure task status update and OTP creation happen within a single database transaction.

## 2. Business Logic Fixes

- [ ] **Task Acceptance:** Prevent helpers from accepting their own tasks if the role/business rules allow such a scenario.
- [ ] **My Accepted Tasks:** Decide how cancelled tasks should appear in the helper's task history.
- [ ] **Available Tasks:** Exclude a helper's own created tasks from their available task pool.
- [ ] **OTP Expiry:** Consistently reject expired OTPs.
- [ ] **OTP Reuse:** Prevent successfully verified OTPs from being reused.

## 3. API Improvements

- [ ] **Task Detail API:** Add an endpoint to retrieve individual task details.
- [ ] **Category API:** Add an endpoint to retrieve available task categories.
- [ ] **Task List Filtering:** Support filtering tasks by status.
- [ ] **Pagination:** Add pagination to available tasks and user task lists.
- [ ] **Response Consistency:** Standardize API success and error response structures.

## 4. Authentication and Security

- [ ] **Registration Role Validation:** Prevent users from assigning themselves arbitrary roles during registration.
- [ ] **OTP Rate Limiting:** Control repeated OTP verification requests.
- [ ] **Permission Review:** Verify authentication, role, and ownership checks across all endpoints.

## 5. Recommended Fixing Order

| Priority | Task |
|---|---|
| 1 | Concurrent task acceptance |
| 2 | OTP validation and attempt limit |
| 3 | Database transactions |
| 4 | Business logic corrections |
| 5 | API improvements |
| 6 | Security review |

## Implementation Approach

- Fix existing code instead of unnecessarily rewriting it.
- Address one issue at a time.
- Preserve the current Django function-based view approach.
- Test each fix before moving to the next one.
- Defer non-critical production improvements until the core functionality is stable.




## frontend things 

# LocalHelp – React Concepts & Frontend Techniques

## 1. React Fundamentals

| Concept | Why it was used |
|---|---|
| Component-Based Architecture | Application ko reusable aur independently manageable UI components mein divide karne ke liye. |
| Functional Components | React pages aur UI components ko JavaScript functions ke through create karne ke liye. |
| JSX | JavaScript ke andar HTML-like UI structure define karne ke liye. |
| Component Reusability | Navbar, layouts aur common UI elements ko multiple pages par reuse karne ke liye. |
| Component Composition | Chhote components ko combine karke complete pages aur layouts banane ke liye. |
| Props | Parent component se child component tak data aur configuration pass karne ke liye. |
| Children Prop | Wrapper components ke andar nested components render karne ke liye. |
| Conditional Rendering | Login state, loading, error aur user role ke according different UI dikhane ke liye. |
| Event Handling | Clicks, form submissions aur input changes handle karne ke liye. |
| React StrictMode | Development mein potential problems aur unsafe patterns identify karne mein help ke liye. |

## 2. React Hooks

| Hook | Why it was used |
|---|---|
| `useState` | Form data, loading, errors, user information aur OTP jaise changing data ko manage karne ke liye. |
| `useEffect` | Component render ke baad API requests aur browser-related side effects execute karne ke liye. |
| `useContext` | Multiple components mein authentication state share karne ke liye. |
| `createContext` | Application-wide authentication context create karne ke liye. |
| `useNavigate` | Login, logout aur task actions ke baad programmatically page navigation ke liye. |
| `useParams` | URL se dynamic task ID retrieve karne ke liye, jaise `/tasks/:id`. |

## 3. State Management & Authentication

| Concept | Why it was used |
|---|---|
| Local Component State | Har component ka independent data manage karne ke liye. |
| Global State Management with Context API | User aur authentication information ko multiple components mein available karane ke liye. |
| AuthProvider | Application ke components ko shared authentication state provide karne ke liye. |
| Lazy State Initialization | Initial render par localStorage se saved user aur token retrieve karne ke liye. |
| State Updates | Login/logout ke baad UI ko automatically update karne ke liye. |
| Persistent Authentication State | Page refresh ke baad bhi user session maintain karne ke liye. |
| Role-Based UI | Requester aur Helper ko unke role ke according different dashboard aur options dikhane ke liye. |
| Conditional Navigation | Authentication status aur role ke according correct dashboard par redirect karne ke liye. |

## 4. React Router

| Concept | Why it was used |
|---|---|
| BrowserRouter | React application mein browser-based routing enable karne ke liye. |
| Routes | Application ke available routes ko organize karne ke liye. |
| Route | URL ko corresponding React component se connect karne ke liye. |
| Link | Page navigation ke liye bina full browser reload ke. |
| Dynamic Routing | Task ID jaise dynamic URL parameters support karne ke liye. |
| Protected Routes | Unauthenticated users ko restricted pages access karne se rokne ke liye. |
| Role-Based Route Protection | Requester ko Helper-only aur Helper ko Requester-only routes access karne se rokne ke liye. |
| Navigate | Conditions ke basis par user ko automatically doosre route par bhejne ke liye. |
| Replace Navigation | Login/logout redirects ke baad unwanted previous history entry avoid karne ke liye. |
| Access Denied Page | Authenticated but unauthorized users ko clear feedback dene ke liye. |

## 5. Forms & Input Handling

| Concept | Why it was used |
|---|---|
| Controlled Components | React state ko input fields ke current values ke saath synchronize rakhne ke liye. |
| Form State Management | Registration, login aur task creation ke form data ko manage karne ke liye. |
| onChange Event | User input ke saath React state update karne ke liye. |
| onSubmit Event | Form submission ko handle karne ke liye. |
| Event Prevention (`preventDefault`) | Form submission par browser ka default page reload prevent karne ke liye. |
| HTML Form Validation | Required fields aur basic input constraints enforce karne ke liye. |
| Custom JavaScript Validation | Password, OTP, title, description aur budget jaise fields ke additional rules check karne ke liye. |
| Numeric Input Sanitization | OTP mein non-numeric characters remove karne ke liye. |
| Duplicate Submission Prevention | Loading state ke through repeated form submissions prevent karne ke liye. |
| Conditional Error Rendering | Validation ya API error hone par user ko message dikhane ke liye. |

## 6. API Integration & Asynchronous JavaScript

| Concept | Why it was used |
|---|---|
| Fetch API | Django REST Framework backend ke saath HTTP communication ke liye. |
| Async/Await | Asynchronous API requests ko readable sequence mein handle karne ke liye. |
| Promises | API requests aur token refresh operations ke asynchronous results handle karne ke liye. |
| Try/Catch/Finally | API errors handle karne aur loading state reset karne ke liye. |
| JSON Serialization | JavaScript objects ko API request body mein JSON format mein bhejne ke liye. |
| JSON Parsing | Backend ke JSON responses ko JavaScript objects mein convert karne ke liye. |
| HTTP Status Handling | Successful aur failed API responses ko distinguish karne ke liye. |
| Centralized API Service | API requests ko `api.js` mein centralize karke repeated fetch logic reduce karne ke liye. |
| Reusable `apiFetch()` | Different pages se common API request functionality use karne ke liye. |
| API Error Handling | Backend aur network errors ko frontend par display karne ke liye. |
| Loading States | API operation complete hone tak loading feedback dene ke liye. |

## 7. JWT Authentication & Session Management

| Concept | Why it was used |
|---|---|
| JWT Authentication | Backend par user identity verify karne ke liye. |
| Access Token | Protected API endpoints access karne ke liye. |
| Refresh Token | Access token expire hone par naya access token lene ke liye. |
| Authorization Header | API requests mein `Bearer` token send karne ke liye. |
| localStorage | Browser refresh ke baad authentication information preserve karne ke liye. |
| Automatic Token Refresh | Expired access token ke case mein user ko manually login karne se bachane ke liye. |
| API Request Retry | Token refresh ke baad original failed API request dobara execute karne ke liye. |
| Single-Flight Refresh | Multiple simultaneous 401 responses ke case mein ek shared refresh request use karne ke liye. |
| Logout Cleanup | Logout ke time access token, refresh token aur user data clear karne ke liye. |
| Session Expiry Handling | Refresh token invalid hone par authentication data clear karke login page par redirect karne ke liye. |

## 8. Browser & Web Platform Concepts

| Concept | Why it was used |
|---|---|
| Browser History API (through React Router) | Application navigation aur browser history manage karne ke liye. |
| Browser Back/Forward Navigation | Navigation ke dauran user experience maintain karne ke liye. |
| Browser Back-Forward Cache (bfcache) | Browser ke cached page restore hone par stale protected UI handle karne ke liye. |
| `pageshow` Event | Browser history se page restore hone par authentication-related UI refresh/check karne ke liye. |
| `window.location.href` | Invalid session ke case mein login page par redirect karne ke liye. |
| localStorage API | Client-side session information store aur retrieve karne ke liye. |

## 9. UI & Styling Technologies

| Technology / Concept | Why it was used |
|---|---|
| Bootstrap | Responsive grid, spacing, forms aur common UI styling ke liye. |
| Custom CSS | LocalHelp ki branding aur page-specific styling ke liye. |
| React Router Navigation Styling | Links aur navigation elements ko application design ke saath integrate karne ke liye. |
| Vite | React development server aur frontend build tooling ke liye. |
| Modular CSS Files | Different pages ki styling ko organize aur maintain karne ke liye. |

---

## 10. Important Concepts Not to Claim as Implemented

Ye concepts React ecosystem mein popular hain, lekin LocalHelp ke current implementation mein inka use confirm nahi hai:

- Redux / Redux Toolkit
- Zustand
- React Query / TanStack Query
- Axios
- useReducer
- useMemo
- useCallback
- useRef
- Custom Hooks
- TypeScript
- Server-Side Rendering (SSR)
- Next.js
- React.lazy / Suspense-based code splitting
- WebSockets / Socket.IO

Inhe tabhi apne project ke implemented concepts mein add karna jab actual implementation ho.