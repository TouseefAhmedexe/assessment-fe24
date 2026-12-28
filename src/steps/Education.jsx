import { useForm, useFieldArray } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { educationSchema } from '../schemas/educationSchema.js'
import FormNavigation from '../components/FormNavigation.jsx'

function Education({ data, onNext, onBack }) {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(educationSchema),
    defaultValues: {
      degrees: data.degrees && data.degrees.length > 0
        ? data.degrees
        : [{ level: '', field: '', institution: '', graduationYear: '' }],
    },
  })

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'degrees',
  })

  return (
    <form onSubmit={handleSubmit(onNext)}>
      <h2>Education Information</h2>

      {fields.map((field, index) => (
        <div key={field.id} className="dynamic-entry">
          <div className="dynamic-entry-header">
            <span>Degree {index + 1}</span>
            {fields.length > 1 && (
              <button type="button" className="btn-remove" onClick={() => remove(index)}>
                Remove
              </button>
            )}
          </div>

          <div className="form-row">
            <div className="field">
              <label htmlFor={`degrees.${index}.level`}>Degree Level</label>
              <select id={`degrees.${index}.level`} {...register(`degrees.${index}.level`)}>
                <option value="">Select level</option>
                <option value="high_school">High School</option>
                <option value="associate">Associate</option>
                <option value="bachelor">Bachelor</option>
                <option value="master">Master</option>
                <option value="phd">PhD</option>
              </select>
              {errors.degrees?.[index]?.level && (
                <span className="error">{errors.degrees[index].level.message}</span>
              )}
            </div>
            <div className="field">
              <label htmlFor={`degrees.${index}.field`}>Field of Study</label>
              <input id={`degrees.${index}.field`} type="text" {...register(`degrees.${index}.field`)} />
              {errors.degrees?.[index]?.field && (
                <span className="error">{errors.degrees[index].field.message}</span>
              )}
            </div>
          </div>

          <div className="form-row">
            <div className="field">
              <label htmlFor={`degrees.${index}.institution`}>Institution</label>
              <input id={`degrees.${index}.institution`} type="text" {...register(`degrees.${index}.institution`)} />
              {errors.degrees?.[index]?.institution && (
                <span className="error">{errors.degrees[index].institution.message}</span>
              )}
            </div>
            <div className="field">
              <label htmlFor={`degrees.${index}.graduationYear`}>Graduation Year</label>
              <input id={`degrees.${index}.graduationYear`} type="text" placeholder="e.g. 2020" {...register(`degrees.${index}.graduationYear`)} />
              {errors.degrees?.[index]?.graduationYear && (
                <span className="error">{errors.degrees[index].graduationYear.message}</span>
              )}
            </div>
          </div>
        </div>
      ))}

      {errors.degrees?.message && (
        <span className="error">{errors.degrees.message}</span>
      )}

      <button
        type="button"
        className="btn-add"
        onClick={() => append({ level: '', field: '', institution: '', graduationYear: '' })}
      >
        + Add Another Degree
      </button>

      <FormNavigation currentStep={1} totalSteps={6} onBack={onBack} />
    </form>
  )
}

export default Education
