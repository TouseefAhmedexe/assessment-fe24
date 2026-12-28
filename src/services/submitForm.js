export function submitForm(data) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (data.email && data.email.includes('fail')) {
        reject({ message: 'Server error: this email is already registered.' })
      } else {
        resolve({ message: 'Onboarding form submitted successfully.' })
      }
    }, 1500)
  })
}
