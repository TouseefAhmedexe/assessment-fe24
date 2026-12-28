import { z } from 'zod'

export const educationSchema = z.object({
  degrees: z
    .array(
      z.object({
        level: z.enum(['high_school', 'associate', 'bachelor', 'master', 'phd'], {
          message: 'Select a degree level',
        }),
        field: z.string().min(2, 'Field of study is required'),
        institution: z.string().min(2, 'Institution name is required'),
        graduationYear: z
          .string()
          .regex(/^(19|20)\d{2}$/, 'Enter a valid year'),
      })
    )
    .min(1, 'Add at least one education entry'),
})
