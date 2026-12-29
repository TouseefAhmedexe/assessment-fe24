# FE24 - Advanced Employee Onboarding Form.

## Task

Build a multi-step employee onboarding application in React. The form collects personal information, education history, employment details, skills, and documents across six steps. Each step validates its own fields before allowing the user to proceed. All entered data is preserved when navigating between steps. The final step shows a complete review of the submitted data and sends it to a mock API service, then displays a success or error message based on the response.

## Technologies Used

| Technology | Purpose |
|---|---|
| React 19 | UI framework — component rendering and state management |
| Vite | Development server and build tool |
| React Hook Form | Form state management, field registration, and validation handling |
| Zod | Schema-based validation for each form step |
| @hookform/resolvers | Connects Zod schemas to React Hook Form via `zodResolver` |

## Features Implemented

- Multi-step form with a visual stepper (6 steps)
- Field-level validation errors displayed below each input
- Zod schemas for synchronous validation on Personal, Education, Employment, and Skills steps
- `superRefine` for conditional validation on the Employment step (fields shown or hidden based on employment type)
- `useFieldArray` for dynamic degree entries that can be added or removed
- `useWatch` to reactively show conditional fields based on the selected employment type
- File validation (type and size) on the Documents step using React Hook Form's `validate` option
- Form data preserved across steps using a shared `formData` state in `App.jsx`
- Review screen showing all collected data before submission
- Mock API service with a simulated 1.5-second delay
- Success screen with a Start Over button
- Error screen showing the server error message with a Try Again option

## File Structure

```
assessment-fe24/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx               # Entry point
    ├── App.jsx                # Root component — manages step state and form data
    ├── App.css                # All application styles
    ├── index.css              # Global base styles
    ├── components/
    │   ├── Stepper.jsx        # Visual step progress indicator
    │   └── FormNavigation.jsx # Back / Next / Submit navigation buttons
    ├── schemas/
    │   ├── personalSchema.js  # Zod schema for personal information
    │   ├── educationSchema.js # Zod schema for education (array of degree objects)
    │   ├── employmentSchema.js# Zod schema with superRefine for conditional validation
    │   └── skillsSchema.js    # Zod schema requiring at least one skill
    ├── steps/
    │   ├── PersonalInfo.jsx   # Step 1 — name, email, phone, DOB, gender, address
    │   ├── Education.jsx      # Step 2 — dynamic degree entries (useFieldArray)
    │   ├── Employment.jsx     # Step 3 — employment type with conditional fields
    │   ├── Skills.jsx         # Step 4 — skill checkboxes and custom skill input
    │   ├── Documents.jsx      # Step 5 — file upload with type and size validation
    │   └── Review.jsx         # Step 6 — review all data and submit
    └── services/
        └── submitForm.js      # Mock API — resolves after 1.5s, rejects if email contains "fail"
```

## How to Run

**Prerequisites:** Node.js v18 or higher

**1. Install dependencies**

```bash
npm install
```

**2. Start the development server**

```bash
npm run dev
```

The app will be available at `http://localhost:5173`.

**3. Build for production**

```bash
npm run build
```

**4. Preview the production build**

```bash
npm run preview
```

## Testing the Mock API

The mock service in `src/services/submitForm.js` simulates a real API call.

- Any valid email will result in a **success** response.
- If the email address contains the word `fail` (e.g. `test@fail.com`), the service returns an **error** response to demonstrate server-side error handling.
