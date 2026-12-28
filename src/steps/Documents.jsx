import { useForm } from 'react-hook-form'
import FormNavigation from '../components/FormNavigation.jsx'

const ALLOWED_TYPES = ['application/pdf', 'image/jpeg', 'image/png']
const MAX_SIZE = 5 * 1024 * 1024

function validateFile(fileList, required) {
  if (!fileList || fileList.length === 0) {
    return required ? 'This document is required' : true
  }
  const file = fileList[0]
  if (!ALLOWED_TYPES.includes(file.type)) {
    return 'Only PDF, JPG, or PNG files are allowed'
  }
  if (file.size > MAX_SIZE) {
    return 'File size must be under 5 MB'
  }
  return true
}

function FileField({ id, label, required, register, error }) {
  return (
    <div className="field">
      <label htmlFor={id}>
        {label} {required && <span className="required-mark">*</span>}
      </label>
      <input
        id={id}
        type="file"
        accept=".pdf,.jpg,.jpeg,.png"
        {...register(id, {
          validate: (fileList) => validateFile(fileList, required),
        })}
      />
      {error && <span className="error">{error.message}</span>}
    </div>
  )
}

function Documents({ data, onNext, onBack }) {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: {
      resume: undefined,
      idProof: undefined,
      certificate: undefined,
    },
  })

  const resumeFile = watch('resume')
  const idProofFile = watch('idProof')
  const certificateFile = watch('certificate')

  function getFileName(fileList) {
    if (fileList && fileList.length > 0) return fileList[0].name
    return null
  }

  function onSubmit(formValues) {
    const docs = {
      resumeName: getFileName(formValues.resume),
      idProofName: getFileName(formValues.idProof),
      certificateName: getFileName(formValues.certificate),
    }
    onNext(docs)
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <h2>Document Upload</h2>
      <p className="upload-note">Accepted formats: PDF, JPG, PNG. Max size: 5 MB per file.</p>

      <FileField
        id="resume"
        label="Resume / CV"
        required={true}
        register={register}
        error={errors.resume}
      />
      {getFileName(resumeFile) && (
        <p className="file-selected">Selected: {getFileName(resumeFile)}</p>
      )}

      <FileField
        id="idProof"
        label="ID Proof (Passport / National ID)"
        required={true}
        register={register}
        error={errors.idProof}
      />
      {getFileName(idProofFile) && (
        <p className="file-selected">Selected: {getFileName(idProofFile)}</p>
      )}

      <FileField
        id="certificate"
        label="Degree Certificate (optional)"
        required={false}
        register={register}
        error={errors.certificate}
      />
      {getFileName(certificateFile) && (
        <p className="file-selected">Selected: {getFileName(certificateFile)}</p>
      )}

      <FormNavigation currentStep={4} totalSteps={6} onBack={onBack} />
    </form>
  )
}

export default Documents
