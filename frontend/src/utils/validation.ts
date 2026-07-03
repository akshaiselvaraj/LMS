const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateName(value: string): string | undefined {
  if (value.length < 2) return "Name must be at least 2 characters";
  return undefined;
}

export function validateEmail(value: string): string | undefined {
  if (!EMAIL_RE.test(value)) return "Enter a valid email address";
  return undefined;
}

export function validatePassword(value: string): string | undefined {
  if (value.length < 8) return "Password must be at least 8 characters";
  return undefined;
}

export function validateCourseTitle(value: string): string | undefined {
  if (value.length < 3) return "Title must be at least 3 characters";
  return undefined;
}

export function validateCourseDescription(value: string): string | undefined {
  if (value.length < 10) return "Description must be at least 10 characters";
  return undefined;
}

export function validateLessonTitle(value: string): string | undefined {
  if (value.length < 3) return "Title must be at least 3 characters";
  return undefined;
}

export function validateLessonContent(value: string): string | undefined {
  if (value.length < 1) return "Content is required";
  return undefined;
}
