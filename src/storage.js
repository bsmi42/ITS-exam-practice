// Progress is kept in localStorage:
// { subjects: { [id]: { best, attempts } }, missed: [questionKey, ...], shuffle: bool }
const KEY = 'sec26-quiz-v1'

export function loadProgress() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY))
    if (raw && typeof raw === 'object') {
      return { subjects: {}, missed: [], shuffle: true, ...raw }
    }
  } catch {
    // ignore corrupt storage
  }
  return { subjects: {}, missed: [], shuffle: true }
}

export function saveProgress(progress) {
  try {
    localStorage.setItem(KEY, JSON.stringify(progress))
  } catch {
    // storage full or disabled: progress just won't persist
  }
}
