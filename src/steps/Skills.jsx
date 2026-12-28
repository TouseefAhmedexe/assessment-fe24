import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { skillsSchema } from '../schemas/skillsSchema.js'
import FormNavigation from '../components/FormNavigation.jsx'

const AVAILABLE_SKILLS = [
  'JavaScript',
  'TypeScript',
  'React',
  'Node.js',
  'Python',
  'Java',
  'SQL',
  'Git',
  'Docker',
  'AWS',
  'Figma',
  'Project Management',
]

function Skills({ data, onNext, onBack }) {
  const [customInput, setCustomInput] = useState('')

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(skillsSchema),
    defaultValues: {
      skills: data.skills || [],
      customSkill: data.customSkill || '',
    },
  })

  const selectedSkills = watch('skills') || []

  function addCustomSkill() {
    const trimmed = customInput.trim()
    if (trimmed && !selectedSkills.includes(trimmed)) {
      setValue('skills', [...selectedSkills, trimmed])
      setValue('customSkill', trimmed)
      setCustomInput('')
    }
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter') {
      e.preventDefault()
      addCustomSkill()
    }
  }

  return (
    <form onSubmit={handleSubmit(onNext)}>
      <h2>Skills Selection</h2>

      <div className="skills-grid">
        {AVAILABLE_SKILLS.map((skill) => (
          <label key={skill} className="skill-checkbox">
            <input
              type="checkbox"
              value={skill}
              {...register('skills')}
            />
            {skill}
          </label>
        ))}
      </div>

      {errors.skills && (
        <span className="error">{errors.skills.message}</span>
      )}

      <div className="custom-skill-row">
        <input
          type="text"
          placeholder="Add a custom skill"
          value={customInput}
          onChange={(e) => setCustomInput(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button type="button" className="btn-add" onClick={addCustomSkill}>
          Add
        </button>
      </div>

      {selectedSkills.filter((s) => !AVAILABLE_SKILLS.includes(s)).length > 0 && (
        <div className="custom-skills-list">
          {selectedSkills
            .filter((s) => !AVAILABLE_SKILLS.includes(s))
            .map((skill) => (
              <span key={skill} className="skill-tag">
                {skill}
                <button
                  type="button"
                  onClick={() =>
                    setValue(
                      'skills',
                      selectedSkills.filter((s) => s !== skill)
                    )
                  }
                >
                  ×
                </button>
              </span>
            ))}
        </div>
      )}

      <FormNavigation currentStep={3} totalSteps={6} onBack={onBack} />
    </form>
  )
}

export default Skills
