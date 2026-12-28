import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { personalSchema } from '../schemas/personalSchema.js'
import FormNavigation from '../components/FormNavigation.jsx'

function PersonalInfo({ data, onNext }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(personalSchema),
    defaultValues: data,
  })

  return (
    <form onSubmit={handleSubmit(onNext)}>
      <h2>Personal Information</h2>

      <div className="form-row">
        <div className="field">
          <label htmlFor="firstName">First Name</label>
          <input id="firstName" type="text" {...register('firstName')} />
          {errors.firstName && <span className="error">{errors.firstName.message}</span>}
        </div>
        <div className="field">
          <label htmlFor="lastName">Last Name</label>
          <input id="lastName" type="text" {...register('lastName')} />
          {errors.lastName && <span className="error">{errors.lastName.message}</span>}
        </div>
      </div>

      <div className="form-row">
        <div className="field">
          <label htmlFor="email">Email</label>
          <input id="email" type="email" {...register('email')} />
          {errors.email && <span className="error">{errors.email.message}</span>}
        </div>
        <div className="field">
          <label htmlFor="phone">Phone</label>
          <input id="phone" type="tel" {...register('phone')} />
          {errors.phone && <span className="error">{errors.phone.message}</span>}
        </div>
      </div>

      <div className="form-row">
        <div className="field">
          <label htmlFor="dateOfBirth">Date of Birth</label>
          <input id="dateOfBirth" type="date" {...register('dateOfBirth')} />
          {errors.dateOfBirth && <span className="error">{errors.dateOfBirth.message}</span>}
        </div>
        <div className="field">
          <label htmlFor="gender">Gender</label>
          <select id="gender" {...register('gender')}>
            <option value="">Select gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
          {errors.gender && <span className="error">{errors.gender.message}</span>}
        </div>
      </div>

      <div className="field">
        <label htmlFor="address">Address</label>
        <input id="address" type="text" {...register('address')} />
        {errors.address && <span className="error">{errors.address.message}</span>}
      </div>

      <div className="form-row">
        <div className="field">
          <label htmlFor="city">City</label>
          <input id="city" type="text" {...register('city')} />
          {errors.city && <span className="error">{errors.city.message}</span>}
        </div>
        <div className="field">
          <label htmlFor="country">Country</label>
          <input id="country" type="text" {...register('country')} />
          {errors.country && <span className="error">{errors.country.message}</span>}
        </div>
      </div>

      <FormNavigation currentStep={0} totalSteps={6} />
    </form>
  )
}

export default PersonalInfo
